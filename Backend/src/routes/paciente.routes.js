const express = require('express');
const pool = require('../config/db');
const { authenticate, requireRole } = require('../middleware/auth');
const { MOTIVOS_CITA } = require('../constants/citasCatalog');
const { createGoogleCalendarEvent } = require('../services/googleCalendar');
const { sendAppointmentConfirmationEmail } = require('../services/mailer');
const { syncPendingStripePaymentsForPaciente } = require('../services/payments');

const router = express.Router();

const MAX_BOOKING_RANGE_MONTHS = 1;
const FIRST_PATIENT_APPOINTMENT_COST = 200;
const DEFAULT_PATIENT_APPOINTMENT_COST = Number.isFinite(Number(process.env.DEFAULT_PATIENT_APPOINTMENT_COST))
  && Number(process.env.DEFAULT_PATIENT_APPOINTMENT_COST) > 0
  ? Number(process.env.DEFAULT_PATIENT_APPOINTMENT_COST)
  : FIRST_PATIENT_APPOINTMENT_COST;
const SLOT_STEP_MINUTES = 15;
const DATE_YMD_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
const CLINIC_HOURS_BY_DAY = {
  1: { start: '09:00', end: '20:00' },
  2: { start: '09:00', end: '20:00' },
  3: { start: '09:00', end: '20:00' },
  4: { start: '09:00', end: '20:00' },
  5: { start: '09:00', end: '20:00' },
  6: { start: '10:00', end: '14:00' }
};

const parseDateYMD = (rawValue = '') => {
  const cleanValue = String(rawValue).trim();

  if (!DATE_YMD_PATTERN.test(cleanValue)) {
    return null;
  }

  const parsedDate = new Date(`${cleanValue}T00:00:00`);

  if (Number.isNaN(parsedDate.getTime())) {
    return null;
  }

  const yyyy = parsedDate.getFullYear();
  const mm = String(parsedDate.getMonth() + 1).padStart(2, '0');
  const dd = String(parsedDate.getDate()).padStart(2, '0');

  if (`${yyyy}-${mm}-${dd}` !== cleanValue) {
    return null;
  }

  return parsedDate;
};

const parseTimeToMinutes = (timeValue = '') => {
  const [hours, minutes] = String(timeValue).split(':').map(Number);

  if (!Number.isInteger(hours) || !Number.isInteger(minutes)) {
    return null;
  }

  if (hours < 0 || hours > 23 || minutes < 0 || minutes > 59) {
    return null;
  }

  return (hours * 60) + minutes;
};

const formatMinutesToTime = (minutesValue) => {
  const hours = String(Math.floor(minutesValue / 60)).padStart(2, '0');
  const minutes = String(minutesValue % 60).padStart(2, '0');
  return `${hours}:${minutes}`;
};

const getClinicScheduleForDate = (dateValue) => {
  const dayHours = CLINIC_HOURS_BY_DAY[dateValue.getDay()];

  if (!dayHours) {
    return null;
  }

  const startMinutes = parseTimeToMinutes(dayHours.start);
  const endMinutes = parseTimeToMinutes(dayHours.end);

  if (startMinutes === null || endMinutes === null || endMinutes <= startMinutes) {
    return null;
  }

  return {
    startLabel: dayHours.start,
    endLabel: dayHours.end,
    startMinutes,
    endMinutes
  };
};

const parseDateTime = (rawValue = '') => {
  const normalized = String(rawValue).trim().replace('T', ' ');

  if (!normalized) {
    return null;
  }

  const fullValue = normalized.length === 16 ? `${normalized}:00` : normalized;
  const parsedDate = new Date(fullValue.replace(' ', 'T'));

  if (Number.isNaN(parsedDate.getTime())) {
    return null;
  }

  return {
    sqlValue: fullValue,
    dateValue: parsedDate
  };
};

const addMonths = (dateValue, months) => {
  const copy = new Date(dateValue.getTime());
  copy.setMonth(copy.getMonth() + months);
  return copy;
};

const isDateWithinBookingDateWindow = (dateValue) => {
  const now = new Date();
  const minDate = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, 0, 0, 0);
  const maxDate = addMonths(minDate, MAX_BOOKING_RANGE_MONTHS);
  maxDate.setHours(23, 59, 59, 999);

  return dateValue.getTime() >= minDate.getTime() && dateValue.getTime() <= maxDate.getTime();
};

const isDateWithinBookingWindow = (dateValue) => {
  const now = new Date();
  const maxDate = addMonths(now, MAX_BOOKING_RANGE_MONTHS);

  return dateValue.getTime() > now.getTime() && dateValue.getTime() <= maxDate.getTime();
};

const hasDentistScheduleConflict = async ({ dentistId, startDateTime, durationMin }) => {
  const [rows] = await pool.query(
    `SELECT id_cita
     FROM citas
     WHERE id_dentista = ?
       AND estado <> 'cancelada'
       AND fecha_hora < DATE_ADD(?, INTERVAL ? MINUTE)
       AND DATE_ADD(fecha_hora, INTERVAL duracion_min MINUTE) > ?
     LIMIT 1`,
    [dentistId, startDateTime, durationMin, startDateTime]
  );

  return rows.length > 0;
};

const buildAvailabilitySlots = ({ schedule, existingAppointments, durationMin, targetDate }) => {
  const now = new Date();
  const isToday = targetDate.toDateString() === now.toDateString();
  const nowMinutes = (now.getHours() * 60) + now.getMinutes();

  const occupiedIntervals = existingAppointments
    .map((appointment) => {
      const start = parseTimeToMinutes(appointment.hora_inicio);
      const duration = Number(appointment.duracion_min);

      if (start === null || !Number.isFinite(duration) || duration <= 0) {
        return null;
      }

      return {
        start,
        end: start + duration
      };
    })
    .filter(Boolean);

  const slots = [];

  for (
    let slotStart = schedule.startMinutes;
    slotStart + durationMin <= schedule.endMinutes;
    slotStart += SLOT_STEP_MINUTES
  ) {
    const slotEnd = slotStart + durationMin;
    const blockedByPastTime = isToday && slotStart <= nowMinutes;
    const blockedByOverlap = occupiedIntervals.some((interval) => {
      return slotStart < interval.end && slotEnd > interval.start;
    });
    const available = !blockedByPastTime && !blockedByOverlap;

    slots.push({
      time: formatMinutesToTime(slotStart),
      available,
      reason: available ? null : (blockedByPastTime ? 'past' : 'occupied')
    });
  }

  return slots;
};

router.get('/dentistas', authenticate, requireRole('paciente'), async (_req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT id_dentista, nombre, titulo
       FROM dentistas
       ORDER BY nombre ASC`
    );

    return res.json({ dentistas: rows });
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error obteniendo dentistas para paciente:', error);
    return res.status(500).json({ message: 'No fue posible cargar los dentistas.' });
  }
});

router.get('/disponibilidad', authenticate, requireRole('paciente'), async (req, res) => {
  const parsedDentistaId = Number(req.query.idDentista);
  const parsedDuracion = Number(req.query.duracionMin || 45);
  const cleanFecha = String(req.query.fecha || '').trim();
  const parsedFecha = parseDateYMD(cleanFecha);

  if (!Number.isInteger(parsedDentistaId) || parsedDentistaId <= 0) {
    return res.status(400).json({ message: 'Selecciona un dentista valido.' });
  }

  if (!Number.isInteger(parsedDuracion) || parsedDuracion < 15 || parsedDuracion > 300) {
    return res.status(400).json({ message: 'La duracion debe estar entre 15 y 300 minutos.' });
  }

  if (!parsedFecha) {
    return res.status(400).json({ message: 'La fecha no es valida.' });
  }

  if (!isDateWithinBookingDateWindow(parsedFecha)) {
    return res.status(400).json({
      message: 'La fecha debe estar dentro del rango permitido (hoy a 1 mes).'
    });
  }

  try {
    const [dentistRows] = await pool.query(
      'SELECT id_dentista FROM dentistas WHERE id_dentista = ? LIMIT 1',
      [parsedDentistaId]
    );

    if (dentistRows.length === 0) {
      return res.status(400).json({ message: 'El dentista seleccionado no existe.' });
    }

    const schedule = getClinicScheduleForDate(parsedFecha);

    if (!schedule) {
      return res.json({
        date: cleanFecha,
        dentistId: parsedDentistaId,
        durationMin: parsedDuracion,
        schedule: null,
        slots: [],
        availableSlots: 0,
        occupiedSlots: 0,
        message: 'La clinica no agenda citas en esta fecha.'
      });
    }

    const [rows] = await pool.query(
      `SELECT TIME_FORMAT(fecha_hora, '%H:%i') AS hora_inicio, duracion_min
       FROM citas
       WHERE id_dentista = ?
         AND DATE(fecha_hora) = ?
         AND estado <> 'cancelada'`,
      [parsedDentistaId, cleanFecha]
    );

    const slots = buildAvailabilitySlots({
      schedule,
      existingAppointments: rows,
      durationMin: parsedDuracion,
      targetDate: parsedFecha
    });

    const availableSlots = slots.filter((slot) => slot.available).length;

    return res.json({
      date: cleanFecha,
      dentistId: parsedDentistaId,
      durationMin: parsedDuracion,
      schedule: {
        start: schedule.startLabel,
        end: schedule.endLabel
      },
      slots,
      availableSlots,
      occupiedSlots: slots.length - availableSlots,
      message: availableSlots > 0
        ? 'Selecciona un horario disponible.'
        : 'No hay horarios disponibles para esta fecha.'
    });
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error obteniendo disponibilidad de paciente:', error);
    return res.status(500).json({ message: 'No fue posible cargar disponibilidad.' });
  }
});

router.post('/citas', authenticate, requireRole('paciente'), async (req, res) => {
  const {
    motivo = '',
    fechaHora = '',
    duracionMin = 45,
    idDentista
  } = req.body || {};

  const cleanMotivo = String(motivo).trim().toLowerCase();
  const parsedDentistaId = Number(idDentista);
  const parsedDuracion = Number(duracionMin);
  const normalizedDateTime = parseDateTime(fechaHora);

  if (!MOTIVOS_CITA.includes(cleanMotivo)) {
    return res.status(400).json({ message: 'Selecciona un tratamiento valido de la lista.' });
  }

  if (!Number.isInteger(parsedDentistaId) || parsedDentistaId <= 0) {
    return res.status(400).json({ message: 'Selecciona un dentista valido.' });
  }

  if (!Number.isInteger(parsedDuracion) || parsedDuracion < 15 || parsedDuracion > 300) {
    return res.status(400).json({ message: 'La duracion debe estar entre 15 y 300 minutos.' });
  }

  if (!normalizedDateTime) {
    return res.status(400).json({ message: 'Selecciona una fecha y hora validas.' });
  }

  if (!isDateWithinBookingWindow(normalizedDateTime.dateValue)) {
    return res.status(400).json({
      message: 'Solo puedes agendar citas en un rango de hoy a 1 mes hacia adelante.'
    });
  }

  const schedule = getClinicScheduleForDate(normalizedDateTime.dateValue);

  if (!schedule) {
    return res.status(400).json({
      message: 'La clinica no agenda citas en esta fecha.'
    });
  }

  const startMinutes = (normalizedDateTime.dateValue.getHours() * 60)
    + normalizedDateTime.dateValue.getMinutes();
  const endMinutes = startMinutes + parsedDuracion;

  if (startMinutes < schedule.startMinutes || endMinutes > schedule.endMinutes) {
    return res.status(400).json({
      message: `La hora seleccionada esta fuera del horario disponible (${schedule.startLabel} a ${schedule.endLabel}).`
    });
  }

  try {
    const [patientRows] = await pool.query(
      'SELECT id_paciente, nombre, correo FROM pacientes WHERE id_paciente = ? LIMIT 1',
      [req.user.profileId]
    );

    if (patientRows.length === 0) {
      return res.status(400).json({ message: 'No encontramos tu perfil de paciente.' });
    }

    const [dentistRows] = await pool.query(
      'SELECT id_dentista, nombre, correo FROM dentistas WHERE id_dentista = ? LIMIT 1',
      [parsedDentistaId]
    );

    if (dentistRows.length === 0) {
      return res.status(400).json({ message: 'El dentista seleccionado no existe.' });
    }

    const hasConflict = await hasDentistScheduleConflict({
      dentistId: parsedDentistaId,
      startDateTime: normalizedDateTime.sqlValue,
      durationMin: parsedDuracion
    });

    if (hasConflict) {
      return res.status(409).json({
        message: 'Ese dentista ya tiene una cita en ese horario. Elige otra hora o dentista.'
      });
    }

    const patient = patientRows[0];
    const dentist = dentistRows[0];

    const [appointmentCounterRows] = await pool.query(
      `SELECT COUNT(*) AS total
       FROM citas
       WHERE id_paciente = ?`,
      [req.user.profileId]
    );

    const totalAppointments = Number(appointmentCounterRows[0]?.total || 0);
    const appointmentCost = totalAppointments === 0
      ? FIRST_PATIENT_APPOINTMENT_COST
      : DEFAULT_PATIENT_APPOINTMENT_COST;

    const [result] = await pool.query(
      `INSERT INTO citas (
        motivo,
        revision_dentista,
        agendada_por,
        costo,
        fecha_hora,
        duracion_min,
        estado,
        id_paciente,
        id_dentista
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        cleanMotivo,
        null,
        'paciente',
        appointmentCost,
        normalizedDateTime.sqlValue,
        parsedDuracion,
        'pendiente',
        req.user.profileId,
        parsedDentistaId
      ]
    );

    const googleCalendarResult = await createGoogleCalendarEvent({
      citaId: result.insertId,
      motivo: cleanMotivo,
      revisionDentista: '',
      costo: appointmentCost,
      estado: 'pendiente',
      fechaHora: normalizedDateTime.sqlValue,
      duracionMin: parsedDuracion,
      paciente: {
        nombre: patient.nombre,
        correo: patient.correo
      },
      dentista: {
        nombre: dentist.nombre,
        correo: dentist.correo
      },
      agendadaPor: 'paciente'
    });

    if (googleCalendarResult.synced) {
      await pool.query(
        `UPDATE citas
         SET google_event_id = ?, google_event_link = ?
         WHERE id_cita = ?`,
        [
          googleCalendarResult.eventId || null,
          googleCalendarResult.eventLink || null,
          result.insertId
        ]
      );
    }

    const emailResult = await sendAppointmentConfirmationEmail({
      recipientEmail: patient.correo,
      recipientName: patient.nombre,
      citaId: result.insertId,
      motivo: cleanMotivo,
      fechaHora: normalizedDateTime.sqlValue,
      costo: appointmentCost,
      dentistaNombre: dentist.nombre
    });

    return res.status(201).json({
      message: 'Tu cita fue agendada correctamente.',
      citaId: result.insertId,
      cita: {
        estado: 'pendiente',
        fechaHora: normalizedDateTime.sqlValue,
        duracionMin: parsedDuracion,
        idDentista: parsedDentistaId,
        costo: appointmentCost
      },
      googleCalendar: {
        synced: Boolean(googleCalendarResult.synced),
        eventLink: googleCalendarResult.eventLink || null,
        warning: googleCalendarResult.synced ? null : 'No se pudo sincronizar la cita en Google Calendar.'
      },
      notifications: {
        confirmationEmailSent: Boolean(emailResult.ok),
        warning: emailResult.ok ? null : 'La cita fue creada, pero no se pudo enviar el correo de confirmacion.'
      }
    });
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error agendando cita de paciente:', error);
    return res.status(500).json({ message: 'No fue posible agendar la cita.' });
  }
});

router.get('/citas', authenticate, requireRole('paciente'), async (req, res) => {
  try {
    await syncPendingStripePaymentsForPaciente(req.user.profileId).catch(() => null);

    const [rows] = await pool.query(
      `SELECT
         c.id_cita,
         c.motivo,
         c.revision_dentista,
         c.agendada_por,
         c.costo,
         c.fecha_hora,
         c.duracion_min,
         c.estado,
         c.google_event_id,
         c.google_event_link,
         d.id_dentista,
         d.nombre AS dentista_nombre,
         d.titulo AS dentista_titulo
       FROM citas c
       LEFT JOIN dentistas d ON d.id_dentista = c.id_dentista
       WHERE c.id_paciente = ?
       ORDER BY c.fecha_hora DESC, c.id_cita DESC`,
      [req.user.profileId]
    );

    return res.json({ citas: rows });
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error obteniendo citas paciente:', error);
    return res.status(500).json({ message: 'No fue posible cargar tus citas.' });
  }
});

module.exports = router;
