const express = require('express');
const Stripe = require('stripe');
const pool = require('../config/db');
const { authenticate, requireRole } = require('../middleware/auth');
const {
  getStripeConfig,
  getStripeStatus,
  createCheckoutSessionForCita,
  handleStripeWebhookEvent,
  listPaymentsForCita,
  registerCashPaymentForCita,
  confirmStripeSessionForPaciente
} = require('../services/payments');

const router = express.Router();

router.get('/status', authenticate, requireRole('admin', 'dentista'), (_req, res) => {
  return res.json(getStripeStatus());
});

router.post('/checkout-session', authenticate, requireRole('admin', 'dentista', 'paciente'), async (req, res) => {
  const { idCita, amount } = req.body || {};
  let amountToCharge = amount;

  try {
    if (req.user?.role === 'paciente') {
      const parsedCitaId = Number(idCita);

      if (!Number.isInteger(parsedCitaId) || parsedCitaId <= 0) {
        return res.status(400).json({ message: 'La cita seleccionada no es valida.' });
      }

      const [rows] = await pool.query(
        `SELECT id_cita, id_paciente, estado, costo
         FROM citas
         WHERE id_cita = ?
         LIMIT 1`,
        [parsedCitaId]
      );

      if (rows.length === 0) {
        return res.status(404).json({ message: 'La cita no existe.' });
      }

      const cita = rows[0];

      if (Number(cita.id_paciente) !== Number(req.user.profileId)) {
        return res.status(403).json({ message: 'No tienes permisos para cobrar esta cita.' });
      }

      if (String(cita.estado || '').toLowerCase() !== 'pendiente') {
        return res.status(400).json({ message: 'Solo puedes pagar citas pendientes.' });
      }

      const citaAmount = Number(cita.costo || 0);

      if (!Number.isFinite(citaAmount) || citaAmount <= 0) {
        return res.status(400).json({ message: 'Esta cita no tiene un monto disponible para cobro.' });
      }

      amountToCharge = citaAmount;
    }

    const result = await createCheckoutSessionForCita({
      idCita,
      amount: amountToCharge,
      createdByRole: req.user?.role || 'admin',
      createdByProfileId: req.user?.profileId || null
    });

    if (!result.ok) {
      return res.status(400).json({
        message: result.message,
        reason: result.reason
      });
    }

    return res.status(201).json({
      message: 'Sesion de pago creada correctamente.',
      sessionId: result.sessionId,
      url: result.url
    });
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error creando checkout-session:', error);
    return res.status(500).json({ message: 'No fue posible crear la sesion de pago.' });
  }
});

router.post('/cash-payment', authenticate, requireRole('admin', 'dentista'), async (req, res) => {
  const { idCita, amount } = req.body || {};

  try {
    const result = await registerCashPaymentForCita({
      idCita,
      amount,
      createdByRole: req.user?.role || 'admin',
      createdByProfileId: req.user?.profileId || null
    });

    if (!result.ok) {
      return res.status(result.forbidden ? 403 : 400).json({
        message: result.message,
        reason: result.reason
      });
    }

    return res.json({
      message: 'Pago en efectivo registrado correctamente. La cita se marco como confirmada.',
      citaId: result.citaId,
      amount: result.amount,
      updatedCita: result.updatedCita
    });
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error registrando pago en efectivo:', error);
    return res.status(500).json({ message: 'No fue posible registrar el pago en efectivo.' });
  }
});

router.post('/confirm-session', authenticate, requireRole('paciente'), async (req, res) => {
  const { sessionId } = req.body || {};

  try {
    const result = await confirmStripeSessionForPaciente({
      sessionId,
      pacienteId: req.user?.profileId
    });

    if (!result.ok) {
      return res.status(result.forbidden ? 403 : 400).json({
        message: result.message,
        reason: result.reason
      });
    }

    return res.json({
      message: result.message,
      paid: Boolean(result.paid),
      paymentStatus: result.paymentStatus || null,
      updateResult: result.updateResult || null
    });
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error confirmando sesion de pago:', error);
    return res.status(500).json({ message: 'No fue posible confirmar la sesion de pago.' });
  }
});

router.get('/citas/:idCita', authenticate, requireRole('admin', 'dentista'), async (req, res) => {
  const result = await listPaymentsForCita(req.params.idCita);

  if (!result.ok) {
    return res.status(400).json({ message: result.message });
  }

  return res.json({ pagos: result.pagos });
});

router.post('/webhook', express.raw({ type: 'application/json' }), async (req, res) => {
  const config = getStripeConfig();

  if (!config.enabled || !config.configured) {
    return res.status(400).json({ message: 'Stripe no esta configurado en el backend.' });
  }

  if (!String(config.webhookSecret || '').trim()) {
    return res.status(400).json({ message: 'Falta STRIPE_WEBHOOK_SECRET para validar webhook.' });
  }

  const signature = req.headers['stripe-signature'];

  if (!signature) {
    return res.status(400).json({ message: 'Falta firma de Stripe webhook.' });
  }

  try {
    const stripe = new Stripe(config.secretKey);
    const event = stripe.webhooks.constructEvent(req.body, signature, config.webhookSecret);

    await handleStripeWebhookEvent(event);

    return res.json({ received: true });
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error procesando webhook Stripe:', error?.message || error);
    return res.status(400).json({ message: 'Webhook de Stripe invalido.' });
  }
});

module.exports = router;
