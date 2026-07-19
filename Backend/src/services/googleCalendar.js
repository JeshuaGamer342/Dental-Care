const { google } = require('googleapis');

const DEFAULT_TIMEZONE = 'America/Santo_Domingo';
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const isTruthy = (value) => {
  return String(value || '').trim().toLowerCase() === 'true';
};

const hasValue = (value) => {
  return String(value || '').trim().length > 0;
};

const normalizeDateTime = (value = '') => {
  const cleanValue = String(value).trim().replace(' ', 'T');

  if (!cleanValue) {
    return null;
  }

  const fullValue = cleanValue.length === 16 ? `${cleanValue}:00` : cleanValue;
  const date = new Date(`${fullValue}Z`);

  if (Number.isNaN(date.getTime())) {
    return null;
  }

  return fullValue;
};

const addMinutesAsDateTime = (dateTimeValue, minutesToAdd) => {
  const baseDate = new Date(`${dateTimeValue}Z`);

  if (Number.isNaN(baseDate.getTime())) {
    return null;
  }

  baseDate.setUTCMinutes(baseDate.getUTCMinutes() + Number(minutesToAdd || 0));

  const year = baseDate.getUTCFullYear();
  const month = String(baseDate.getUTCMonth() + 1).padStart(2, '0');
  const day = String(baseDate.getUTCDate()).padStart(2, '0');
  const hours = String(baseDate.getUTCHours()).padStart(2, '0');
  const minutes = String(baseDate.getUTCMinutes()).padStart(2, '0');
  const seconds = String(baseDate.getUTCSeconds()).padStart(2, '0');

  return `${year}-${month}-${day}T${hours}:${minutes}:${seconds}`;
};

const normalizeLabel = (value = '') => {
  return String(value)
    .trim()
    .replace(/\s+/g, ' ')
    .replace(/^./, (firstChar) => firstChar.toUpperCase());
};

const getGoogleCalendarConfig = () => {
  const enabled = isTruthy(process.env.GOOGLE_CALENDAR_ENABLED);

  const config = {
    enabled,
    clientId: process.env.GOOGLE_CLIENT_ID || '',
    clientSecret: process.env.GOOGLE_CLIENT_SECRET || '',
    refreshToken: process.env.GOOGLE_REFRESH_TOKEN || '',
    calendarId: process.env.GOOGLE_CALENDAR_ID || 'primary',
    timeZone: process.env.GOOGLE_CALENDAR_TIMEZONE || DEFAULT_TIMEZONE,
    sendUpdates: process.env.GOOGLE_CALENDAR_SEND_UPDATES || 'all'
  };

  const configured = hasValue(config.clientId)
    && hasValue(config.clientSecret)
    && hasValue(config.refreshToken)
    && hasValue(config.calendarId);

  return {
    ...config,
    configured,
    connected: enabled && configured
  };
};

const getGoogleCalendarStatus = () => {
  const config = getGoogleCalendarConfig();

  if (!config.enabled) {
    return {
      enabled: false,
      configured: false,
      connected: false,
      message: 'Google Calendar esta desactivado por configuracion.'
    };
  }

  if (!config.configured) {
    return {
      enabled: true,
      configured: false,
      connected: false,
      message: 'Faltan credenciales de Google Calendar en variables de entorno.'
    };
  }

  return {
    enabled: true,
    configured: true,
    connected: true,
    message: 'Google Calendar conectado y listo para enviar invitaciones por correo.'
  };
};

const buildAuthClient = (config) => {
  const auth = new google.auth.OAuth2(
    config.clientId,
    config.clientSecret
  );

  auth.setCredentials({
    refresh_token: config.refreshToken
  });

  return auth;
};

const buildDescription = ({ citaId, motivo, revisionDentista, costo, estado, paciente, dentista, agendadaPor }) => {
  const lines = [
    `Cita #${citaId}`,
    `Motivo: ${normalizeLabel(motivo)}`,
    revisionDentista ? `Revision dentista: ${normalizeLabel(revisionDentista)}` : '',
    `Paciente: ${paciente.nombre} (${paciente.correo})`,
    `Dentista: ${dentista.nombre} (${dentista.correo})`,
    `Costo: $${Number(costo || 0).toFixed(2)} MXN`,
    `Estado inicial: ${normalizeLabel(estado)}`,
    `Agendada por: ${normalizeLabel(agendadaPor)}`
  ];

  return lines.filter(Boolean).join('\n');
};

const buildAttendees = (emails) => {
  return [...new Set(emails)]
    .filter((email) => EMAIL_PATTERN.test(String(email || '').trim().toLowerCase()))
    .map((email) => ({ email: String(email).trim().toLowerCase() }));
};

const createGoogleCalendarEvent = async ({
  citaId,
  motivo,
  revisionDentista,
  costo,
  estado,
  fechaHora,
  duracionMin,
  paciente,
  dentista,
  agendadaPor
}) => {
  const config = getGoogleCalendarConfig();

  if (!config.enabled) {
    return {
      synced: false,
      skipped: true,
      reason: 'calendar_disabled'
    };
  }

  if (!config.configured) {
    return {
      synced: false,
      skipped: true,
      reason: 'missing_credentials'
    };
  }

  const startDateTime = normalizeDateTime(fechaHora);

  if (!startDateTime) {
    return {
      synced: false,
      skipped: true,
      reason: 'invalid_datetime'
    };
  }

  const endDateTime = addMinutesAsDateTime(startDateTime, Number(duracionMin || 60));

  if (!endDateTime) {
    return {
      synced: false,
      skipped: true,
      reason: 'invalid_datetime'
    };
  }

  const eventPayload = {
    summary: `Cita dental: ${normalizeLabel(motivo)}`,
    description: buildDescription({
      citaId,
      motivo,
      revisionDentista,
      costo,
      estado,
      paciente,
      dentista,
      agendadaPor
    }),
    start: {
      dateTime: startDateTime,
      timeZone: config.timeZone
    },
    end: {
      dateTime: endDateTime,
      timeZone: config.timeZone
    },
    attendees: buildAttendees([paciente.correo, dentista.correo]),
    reminders: {
      useDefault: true
    }
  };

  try {
    const auth = buildAuthClient(config);
    const calendar = google.calendar({ version: 'v3', auth });

    const response = await calendar.events.insert({
      calendarId: config.calendarId,
      sendUpdates: config.sendUpdates,
      requestBody: eventPayload
    });

    return {
      synced: true,
      skipped: false,
      eventId: response.data.id || null,
      eventLink: response.data.htmlLink || null
    };
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error creando evento en Google Calendar:', error?.message || error);

    return {
      synced: false,
      skipped: false,
      reason: 'google_api_error',
      errorMessage: error?.message || 'No fue posible crear evento en Google Calendar.'
    };
  }
};

module.exports = {
  getGoogleCalendarStatus,
  createGoogleCalendarEvent
};
