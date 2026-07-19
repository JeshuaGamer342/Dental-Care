const Stripe = require('stripe');
const pool = require('../config/db');

const CURRENCY = 'mxn';

const isTruthy = (value) => String(value || '').trim().toLowerCase() === 'true';

const hasValue = (value) => String(value || '').trim().length > 0;

const getStripeConfig = () => {
  const enabled = isTruthy(process.env.STRIPE_ENABLED);
  const secretKey = process.env.STRIPE_SECRET_KEY || '';
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET || '';
  const successUrl = process.env.STRIPE_SUCCESS_URL || 'http://localhost:5173/pago-exitoso';
  const cancelUrl = process.env.STRIPE_CANCEL_URL || 'http://localhost:5173/pago-cancelado';

  const configured = hasValue(secretKey) && hasValue(successUrl) && hasValue(cancelUrl);

  return {
    enabled,
    configured,
    connected: enabled && configured,
    secretKey,
    webhookSecret,
    successUrl,
    cancelUrl
  };
};

const getStripeStatus = () => {
  const config = getStripeConfig();

  if (!config.enabled) {
    return {
      enabled: false,
      configured: false,
      connected: false,
      message: 'Stripe esta desactivado por configuracion.'
    };
  }

  if (!config.configured) {
    return {
      enabled: true,
      configured: false,
      connected: false,
      message: 'Faltan credenciales o URLs de Stripe en variables de entorno.'
    };
  }

  return {
    enabled: true,
    configured: true,
    connected: true,
    message: 'Stripe conectado y listo para procesar pagos.'
  };
};

const getStripeClient = () => {
  const config = getStripeConfig();

  if (!config.connected) {
    return null;
  }

  return new Stripe(config.secretKey);
};

const withSessionIdParam = (urlValue) => {
  const cleanUrl = String(urlValue || '').trim();

  if (!cleanUrl) {
    return cleanUrl;
  }

  const separator = cleanUrl.includes('?') ? '&' : '?';
  return `${cleanUrl}${separator}session_id={CHECKOUT_SESSION_ID}`;
};

const ensureCitaForPayment = async (idCita) => {
  const parsedCitaId = Number(idCita);

  if (!Number.isInteger(parsedCitaId) || parsedCitaId <= 0) {
    return { error: 'La cita seleccionada no es valida.' };
  }

  const [rows] = await pool.query(
    `SELECT
       c.id_cita,
       c.motivo,
       c.costo,
       c.estado,
       p.nombre AS paciente_nombre,
       p.correo AS paciente_correo
     FROM citas c
     LEFT JOIN pacientes p ON p.id_paciente = c.id_paciente
     WHERE c.id_cita = ?
     LIMIT 1`,
    [parsedCitaId]
  );

  if (rows.length === 0) {
    return { error: 'La cita no existe.' };
  }

  return {
    cita: rows[0]
  };
};

const createCheckoutSessionForCita = async ({
  idCita,
  amount,
  createdByRole = 'admin',
  createdByProfileId = null
}) => {
  const config = getStripeConfig();

  if (!config.enabled) {
    return {
      ok: false,
      reason: 'stripe_disabled',
      message: 'Stripe esta desactivado en el backend.'
    };
  }

  if (!config.configured) {
    return {
      ok: false,
      reason: 'missing_credentials',
      message: 'Faltan credenciales de Stripe en el backend.'
    };
  }

  const stripe = getStripeClient();
  const citaValidation = await ensureCitaForPayment(idCita);

  if (citaValidation.error) {
    return {
      ok: false,
      reason: 'invalid_cita',
      message: citaValidation.error
    };
  }

  const cita = citaValidation.cita;
  const amountNumber = Number(amount);

  if (!Number.isFinite(amountNumber) || amountNumber <= 0) {
    return {
      ok: false,
      reason: 'invalid_amount',
      message: 'El monto de pago debe ser mayor a cero.'
    };
  }

  const amountInCents = Math.round(amountNumber * 100);

  try {
    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      payment_method_types: ['card'],
      success_url: withSessionIdParam(config.successUrl),
      cancel_url: config.cancelUrl,
      customer_email: cita.paciente_correo || undefined,
      metadata: {
        citaId: String(cita.id_cita),
        createdByRole: String(createdByRole || 'admin'),
        createdByProfileId: String(createdByProfileId || '')
      },
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: CURRENCY,
            unit_amount: amountInCents,
            product_data: {
              name: `Anticipo cita #${cita.id_cita}`,
              description: `Motivo: ${cita.motivo || 'consulta'}`
            }
          }
        }
      ]
    });

    await pool.query(
      `INSERT INTO pagos_citas (
         id_cita,
         stripe_session_id,
         stripe_payment_intent,
         monto,
         moneda,
         estado,
         metodo,
         creado_por_rol,
         creado_por_id,
         metadata_json
       ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        cita.id_cita,
        session.id || null,
        session.payment_intent || null,
        amountNumber,
        CURRENCY,
        'pending',
        'stripe_checkout',
        String(createdByRole || 'admin').slice(0, 20),
        Number.isInteger(Number(createdByProfileId)) ? Number(createdByProfileId) : null,
        JSON.stringify({
          paciente: cita.paciente_nombre || null,
          pacienteCorreo: cita.paciente_correo || null
        })
      ]
    );

    return {
      ok: true,
      sessionId: session.id,
      url: session.url
    };
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error creando checkout de Stripe:', error?.message || error);

    return {
      ok: false,
      reason: 'stripe_error',
      message: 'No fue posible crear la sesion de pago en Stripe.'
    };
  }
};

const markPaymentAsPaid = async ({ sessionId, paymentIntent }) => {
  if (!String(sessionId || '').trim()) {
    return {
      updatedPayment: false,
      updatedCita: false,
      citaId: null
    };
  }

  const [paymentRows] = await pool.query(
    `SELECT id_cita, estado
     FROM pagos_citas
     WHERE stripe_session_id = ?
     LIMIT 1`,
    [sessionId]
  );

  if (paymentRows.length === 0) {
    return {
      updatedPayment: false,
      updatedCita: false,
      citaId: null
    };
  }

  const paymentRow = paymentRows[0];
  let updatedPayment = false;

  if (String(paymentRow.estado || '').toLowerCase() !== 'paid') {
    const [updateResult] = await pool.query(
      `UPDATE pagos_citas
       SET
         estado = 'paid',
         stripe_payment_intent = COALESCE(?, stripe_payment_intent),
         pagado_en = NOW(),
         actualizado_en = NOW()
       WHERE stripe_session_id = ?`,
      [paymentIntent || null, sessionId]
    );

    updatedPayment = Number(updateResult.affectedRows || 0) > 0;
  } else {
    updatedPayment = true;
  }

  const citaId = Number(paymentRow.id_cita || 0);

  if (!Number.isInteger(citaId) || citaId <= 0) {
    return {
      updatedPayment: true,
      updatedCita: false,
      citaId: null
    };
  }

  const [citaUpdateResult] = await pool.query(
    `UPDATE citas
     SET estado = 'confirmada'
     WHERE id_cita = ?
       AND estado = 'pendiente'`,
    [citaId]
  );

  return {
    updatedPayment: true,
    updatedCita: Number(citaUpdateResult.affectedRows || 0) > 0,
    citaId
  };
};

const markPaymentAsFailed = async ({ sessionId, paymentIntent }) => {
  const [updateResult] = await pool.query(
    `UPDATE pagos_citas
     SET
       estado = 'failed',
       stripe_payment_intent = COALESCE(?, stripe_payment_intent),
       actualizado_en = NOW()
     WHERE stripe_session_id = ?`,
    [paymentIntent || null, sessionId]
  );

  return Number(updateResult.affectedRows || 0) > 0;
};

const handleStripeWebhookEvent = async (event) => {
  if (!event?.type) {
    return {
      processed: false,
      ignored: true,
      reason: 'empty_event'
    };
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data?.object || {};

    const updateResult = await markPaymentAsPaid({
      sessionId: session.id,
      paymentIntent: session.payment_intent || null
    });

    return {
      processed: true,
      ignored: false,
      eventType: event.type,
      updateResult
    };
  }

  if (event.type === 'checkout.session.expired' || event.type === 'payment_intent.payment_failed') {
    const payload = event.data?.object || {};

    const updatedPayment = await markPaymentAsFailed({
      sessionId: payload.id || payload.checkout_session || null,
      paymentIntent: payload.payment_intent || payload.id || null
    });

    return {
      processed: true,
      ignored: false,
      eventType: event.type,
      updatedPayment
    };
  }

  return {
    processed: true,
    ignored: true,
    eventType: event.type,
    reason: 'event_not_handled'
  };
};

const getPaymentIntentId = (session = {}) => {
  if (!session) {
    return null;
  }

  if (typeof session.payment_intent === 'string') {
    return session.payment_intent;
  }

  if (session.payment_intent && typeof session.payment_intent.id === 'string') {
    return session.payment_intent.id;
  }

  return null;
};

const confirmStripeSessionForPaciente = async ({ sessionId, pacienteId }) => {
  const parsedPacienteId = Number(pacienteId);
  const cleanSessionId = String(sessionId || '').trim();

  if (!Number.isInteger(parsedPacienteId) || parsedPacienteId <= 0) {
    return {
      ok: false,
      reason: 'invalid_paciente',
      message: 'Paciente no valido para confirmar pago.'
    };
  }

  if (!cleanSessionId) {
    return {
      ok: false,
      reason: 'invalid_session',
      message: 'La sesion de pago no es valida.'
    };
  }

  const config = getStripeConfig();

  if (!config.connected) {
    return {
      ok: false,
      reason: 'stripe_not_connected',
      message: 'Stripe no esta conectado en el backend.'
    };
  }

  const [rows] = await pool.query(
    `SELECT pc.id_cita, c.id_paciente
     FROM pagos_citas pc
     INNER JOIN citas c ON c.id_cita = pc.id_cita
     WHERE pc.stripe_session_id = ?
     LIMIT 1`,
    [cleanSessionId]
  );

  if (rows.length === 0) {
    return {
      ok: false,
      reason: 'session_not_found',
      message: 'No existe una sesion de pago registrada con ese identificador.'
    };
  }

  if (Number(rows[0].id_paciente) !== parsedPacienteId) {
    return {
      ok: false,
      reason: 'forbidden',
      message: 'No tienes permisos para confirmar esta sesion de pago.',
      forbidden: true
    };
  }

  try {
    const stripe = getStripeClient();
    const session = await stripe.checkout.sessions.retrieve(cleanSessionId, {
      expand: ['payment_intent']
    });

    const paymentStatus = String(session.payment_status || '').toLowerCase();

    if (paymentStatus !== 'paid') {
      return {
        ok: true,
        paid: false,
        paymentStatus,
        message: 'La sesion de pago aun no esta confirmada por Stripe.'
      };
    }

    const updateResult = await markPaymentAsPaid({
      sessionId: cleanSessionId,
      paymentIntent: getPaymentIntentId(session)
    });

    return {
      ok: true,
      paid: true,
      paymentStatus,
      updateResult,
      message: 'Pago confirmado correctamente.'
    };
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error confirmando sesion de Stripe para paciente:', error?.message || error);

    return {
      ok: false,
      reason: 'stripe_error',
      message: 'No fue posible confirmar la sesion de pago en Stripe.'
    };
  }
};

const syncPendingStripePaymentsForPaciente = async (pacienteId) => {
  const parsedPacienteId = Number(pacienteId);

  if (!Number.isInteger(parsedPacienteId) || parsedPacienteId <= 0) {
    return {
      ok: false,
      reason: 'invalid_paciente'
    };
  }

  const config = getStripeConfig();

  if (!config.connected) {
    return {
      ok: true,
      checked: 0,
      updated: 0,
      skipped: true,
      reason: 'stripe_not_connected'
    };
  }

  const stripe = getStripeClient();

  const [rows] = await pool.query(
    `SELECT DISTINCT pc.stripe_session_id
     FROM pagos_citas pc
     INNER JOIN citas c ON c.id_cita = pc.id_cita
     WHERE c.id_paciente = ?
       AND c.estado = 'pendiente'
       AND pc.estado = 'pending'
       AND pc.metodo = 'stripe_checkout'
       AND pc.stripe_session_id IS NOT NULL
       AND pc.stripe_session_id <> ''
     ORDER BY pc.id_pago DESC
     LIMIT 20`,
    [parsedPacienteId]
  );

  let updated = 0;

  for (const row of rows) {
    const sessionId = String(row.stripe_session_id || '').trim();

    if (!sessionId) {
      continue;
    }

    try {
      const session = await stripe.checkout.sessions.retrieve(sessionId, {
        expand: ['payment_intent']
      });

      if (String(session.payment_status || '').toLowerCase() === 'paid') {
        const updateResult = await markPaymentAsPaid({
          sessionId: session.id,
          paymentIntent: getPaymentIntentId(session)
        });

        if (updateResult.updatedPayment || updateResult.updatedCita) {
          updated += 1;
        }
      }
    } catch (error) {
      // eslint-disable-next-line no-console
      console.error('Error sincronizando pago pendiente de Stripe:', error?.message || error);
    }
  }

  return {
    ok: true,
    checked: rows.length,
    updated
  };
};

const listPaymentsForCita = async (idCita) => {
  const parsedCitaId = Number(idCita);

  if (!Number.isInteger(parsedCitaId) || parsedCitaId <= 0) {
    return {
      ok: false,
      message: 'La cita seleccionada no es valida.'
    };
  }

  const [rows] = await pool.query(
    `SELECT
       id_pago,
       id_cita,
       stripe_session_id,
       stripe_payment_intent,
       monto,
       moneda,
       estado,
       metodo,
       creado_por_rol,
       creado_por_id,
       pagado_en,
       creado_en,
       actualizado_en
     FROM pagos_citas
     WHERE id_cita = ?
     ORDER BY id_pago DESC`,
    [parsedCitaId]
  );

  return {
    ok: true,
    pagos: rows
  };
};

const registerCashPaymentForCita = async ({
  idCita,
  amount,
  createdByRole = 'admin',
  createdByProfileId = null
}) => {
  const parsedCitaId = Number(idCita);

  if (!Number.isInteger(parsedCitaId) || parsedCitaId <= 0) {
    return {
      ok: false,
      reason: 'invalid_cita',
      message: 'La cita seleccionada no es valida.'
    };
  }

  const [rows] = await pool.query(
    `SELECT id_cita, id_paciente, id_dentista, costo, estado
     FROM citas
     WHERE id_cita = ?
     LIMIT 1`,
    [parsedCitaId]
  );

  if (rows.length === 0) {
    return {
      ok: false,
      reason: 'cita_not_found',
      message: 'La cita no existe.'
    };
  }

  const cita = rows[0];

  if (
    String(createdByRole || '').toLowerCase() === 'dentista'
    && Number(cita.id_dentista) !== Number(createdByProfileId)
  ) {
    return {
      ok: false,
      reason: 'forbidden',
      message: 'No tienes permisos para registrar pago en efectivo para esta cita.',
      forbidden: true
    };
  }

  if (String(cita.estado || '').toLowerCase() !== 'pendiente') {
    return {
      ok: false,
      reason: 'invalid_status',
      message: 'Solo puedes registrar pago en efectivo para citas pendientes.'
    };
  }

  const amountNumber = Number.isFinite(Number(amount)) && Number(amount) > 0
    ? Number(amount)
    : Number(cita.costo || 0);

  if (!Number.isFinite(amountNumber) || amountNumber <= 0) {
    return {
      ok: false,
      reason: 'invalid_amount',
      message: 'La cita no tiene un monto valido para registrar pago en efectivo.'
    };
  }

  await pool.query(
    `INSERT INTO pagos_citas (
       id_cita,
       stripe_session_id,
       stripe_payment_intent,
       monto,
       moneda,
       estado,
       metodo,
       creado_por_rol,
       creado_por_id,
       metadata_json,
       pagado_en
     ) VALUES (?, NULL, NULL, ?, ?, 'paid', 'efectivo', ?, ?, ?, NOW())`,
    [
      parsedCitaId,
      amountNumber,
      CURRENCY,
      String(createdByRole || 'admin').slice(0, 20),
      Number.isInteger(Number(createdByProfileId)) ? Number(createdByProfileId) : null,
      JSON.stringify({
        tipoPago: 'efectivo',
        registradoManual: true
      })
    ]
  );

  const [updateResult] = await pool.query(
    `UPDATE citas
     SET estado = 'confirmada'
     WHERE id_cita = ?
       AND estado = 'pendiente'`,
    [parsedCitaId]
  );

  return {
    ok: true,
    citaId: parsedCitaId,
    amount: amountNumber,
    updatedCita: Number(updateResult.affectedRows || 0) > 0
  };
};

module.exports = {
  getStripeConfig,
  getStripeStatus,
  createCheckoutSessionForCita,
  handleStripeWebhookEvent,
  listPaymentsForCita,
  registerCashPaymentForCita,
  syncPendingStripePaymentsForPaciente,
  confirmStripeSessionForPaciente
};
