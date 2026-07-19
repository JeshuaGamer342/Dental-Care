const { Resend } = require('resend');

const isTruthy = (value) => String(value || '').trim().toLowerCase() === 'true';

const hasValue = (value) => String(value || '').trim().length > 0;

const FROM_EMAIL_PATTERN = /^([^<>\s@]+@[^<>\s@]+\.[^<>\s@]+|[^<>]+<[^<>\s@]+@[^<>\s@]+\.[^<>\s@]+>)$/;

const normalizeFromEmail = (value = '') => {
  const cleanValue = String(value || '')
    .trim()
    .replace(/^['\"]|['\"]$/g, '')
    .trim();

  if (FROM_EMAIL_PATTERN.test(cleanValue)) {
    return cleanValue;
  }

  return 'onboarding@resend.dev';
};

const normalizeDateTime = (value) => {
  if (!value) {
    return 'Sin fecha';
  }

  return new Date(String(value).replace(' ', 'T')).toLocaleString('es-MX', {
    year: 'numeric',
    month: 'long',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
  });
};

const getMailerConfig = () => {
  const enabled = isTruthy(process.env.MAILER_ENABLED);
  const provider = String(process.env.MAILER_PROVIDER || 'resend').trim().toLowerCase();
  const resendApiKey = process.env.RESEND_API_KEY || '';
  const fromEmail = normalizeFromEmail(process.env.MAILER_FROM_EMAIL || '');

  const configured = provider === 'resend'
    ? hasValue(resendApiKey) && hasValue(fromEmail)
    : false;

  return {
    enabled,
    provider,
    configured,
    connected: enabled && configured,
    resendApiKey,
    fromEmail
  };
};

const getMailerStatus = () => {
  const config = getMailerConfig();

  if (!config.enabled) {
    return {
      enabled: false,
      configured: false,
      connected: false,
      message: 'El modulo de correos esta desactivado por configuracion.'
    };
  }

  if (!config.configured) {
    return {
      enabled: true,
      configured: false,
      connected: false,
      message: 'Faltan credenciales de correo transaccional en variables de entorno.'
    };
  }

  return {
    enabled: true,
    configured: true,
    connected: true,
    message: 'Servicio de correos transaccionales conectado y listo.'
  };
};

const getMailerClient = () => {
  const config = getMailerConfig();

  if (!config.connected || config.provider !== 'resend') {
    return null;
  }

  return {
    config,
    client: new Resend(config.resendApiKey)
  };
};

const sendEmail = async ({ to, subject, html }) => {
  const mailer = getMailerClient();

  if (!mailer) {
    return {
      ok: false,
      reason: 'mailer_not_configured',
      message: 'Servicio de correo no configurado en backend.'
    };
  }

  const cleanTo = String(to || '').trim().toLowerCase();

  if (!cleanTo) {
    return {
      ok: false,
      reason: 'invalid_recipient',
      message: 'Correo de destino no valido.'
    };
  }

  try {
    const response = await mailer.client.emails.send({
      from: mailer.config.fromEmail,
      to: [cleanTo],
      subject,
      html
    });

    if (response?.error) {
      return {
        ok: false,
        reason: 'provider_error',
        message: response.error?.message || 'No fue posible enviar el correo.'
      };
    }

    const providerMailId = response?.data?.id || null;

    if (!providerMailId) {
      return {
        ok: false,
        reason: 'provider_no_id',
        message: 'El proveedor no confirmo el envio del correo.'
      };
    }

    return {
      ok: true,
      id: providerMailId
    };
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error enviando correo:', error?.message || error);

    return {
      ok: false,
      reason: 'provider_error',
      message: 'No fue posible enviar el correo.'
    };
  }
};

const sendAppointmentConfirmationEmail = async ({
  recipientEmail,
  recipientName,
  citaId,
  motivo,
  fechaHora,
  costo,
  dentistaNombre
}) => {
  const formattedDate = normalizeDateTime(fechaHora);
  const subject = `Confirmacion de cita #${citaId}`;
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 640px; margin: 0 auto;">
      <h2 style="color: #0f5da8;">Confirmacion de cita</h2>
      <p>Hola ${recipientName || 'paciente'}, tu cita fue registrada correctamente.</p>
      <ul>
        <li><strong>ID cita:</strong> ${citaId}</li>
        <li><strong>Motivo:</strong> ${motivo}</li>
        <li><strong>Fecha y hora:</strong> ${formattedDate}</li>
        <li><strong>Dentista:</strong> ${dentistaNombre || 'Por confirmar'}</li>
        <li><strong>Costo:</strong> $${Number(costo || 0).toFixed(2)} MXN</li>
      </ul>
      <p>Gracias por confiar en nuestra clinica dental.</p>
    </div>
  `;

  return sendEmail({
    to: recipientEmail,
    subject,
    html
  });
};

const sendAppointmentCancellationEmail = async ({
  recipientEmail,
  recipientName,
  citaId,
  motivo,
  fechaHora,
  cancellationReason
}) => {
  const formattedDate = normalizeDateTime(fechaHora);
  const subject = `Cancelacion de cita #${citaId}`;
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 640px; margin: 0 auto;">
      <h2 style="color: #b93a3a;">Cancelacion de cita</h2>
      <p>Hola ${recipientName || 'paciente'}, te notificamos que tu cita fue cancelada.</p>
      <ul>
        <li><strong>ID cita:</strong> ${citaId}</li>
        <li><strong>Motivo:</strong> ${motivo}</li>
        <li><strong>Fecha y hora programada:</strong> ${formattedDate}</li>
        <li><strong>Motivo de cancelacion:</strong> ${cancellationReason || 'No especificado'}</li>
      </ul>
      <p>Si deseas reagendar, responde este correo o contacta a recepcion.</p>
    </div>
  `;

  return sendEmail({
    to: recipientEmail,
    subject,
    html
  });
};

const sendOtpEmail = async ({
  recipientEmail,
  recipientName,
  otpCode,
  expiresInMinutes = 5,
  purpose = 'login'
}) => {
  const subject = 'Codigo OTP de DentalCare';
  const cleanPurpose = String(purpose || 'login').trim().toLowerCase();
  const purposeLabel = cleanPurpose === 'login' ? 'iniciar sesion' : cleanPurpose;
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 640px; margin: 0 auto;">
      <h2 style="color: #0f5da8;">Codigo OTP</h2>
      <p>Hola ${recipientName || 'paciente'}, usa este codigo para ${purposeLabel}:</p>
      <p style="font-size: 30px; font-weight: 700; letter-spacing: 4px; color: #123c68;">${String(otpCode || '').trim()}</p>
      <p>Este codigo vence en ${Number(expiresInMinutes || 5)} minuto(s).</p>
      <p>Si no solicitaste este codigo, ignora este mensaje.</p>
    </div>
  `;

  return sendEmail({
    to: recipientEmail,
    subject,
    html
  });
};

module.exports = {
  getMailerConfig,
  getMailerStatus,
  sendAppointmentConfirmationEmail,
  sendAppointmentCancellationEmail,
  sendOtpEmail
};
