const express = require('express');
const pool = require('../config/db');
const { authenticate, requireRole } = require('../middleware/auth');
const { MOTIVOS_CITA, OPCIONES_DENTISTA, ESTADOS_CITA } = require('../constants/citasCatalog');
const { createGoogleCalendarEvent, getGoogleCalendarStatus } = require('../services/googleCalendar');
const { sendAppointmentConfirmationEmail } = require('../services/mailer');

const router = express.Router();

const AGENDADA_POR_VALUES = ['admin', 'dentista', 'paciente'];
const FIRST_PATIENT_APPOINTMENT_COST = 200;

const parseDateTime = (rawValue = '') => {
  const normalized = String(rawValue).trim().replace('T', ' ');

  if (!normalized) {
    return null;
  }

  const fullValue = normalized.length === 16 ? `${normalized}:00` : normalized;
  const date = new Date(fullValue.replace(' ', 'T'));

  if (Number.isNaN(date.getTime())) {
    return null;
  }

  return fullValue;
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

router.get('/citas', authenticate, requireRole('admin', 'dentista'), async (_req, res) => {
  try {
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
         p.id_paciente,
         p.nombre AS paciente_nombre,
         p.correo AS paciente_correo,
         d.id_dentista,
         d.nombre AS dentista_nombre,
         d.correo AS dentista_correo,
         d.titulo AS dentista_titulo
       FROM citas c
       LEFT JOIN pacientes p ON p.id_paciente = c.id_paciente
       LEFT JOIN dentistas d ON d.id_dentista = c.id_dentista
       ORDER BY c.fecha_hora DESC, c.id_cita DESC`
    );

    return res.json({ citas: rows });
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error obteniendo citas admin:', error);
    return res.status(500).json({ message: 'No fue posible cargar las citas.' });
  }
});

router.get('/pacientes', authenticate, requireRole('admin', 'dentista'), async (_req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT id_paciente, nombre, correo, numero
       FROM pacientes
       ORDER BY nombre ASC`
    );

    return res.json({ pacientes: rows });
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error obteniendo pacientes:', error);
    return res.status(500).json({ message: 'No fue posible cargar pacientes.' });
  }
});

router.get('/dentistas', authenticate, requireRole('admin', 'dentista'), async (_req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT id_dentista, nombre, correo, titulo, es_admin
       FROM dentistas
       ORDER BY nombre ASC`
    );

    return res.json({ dentistas: rows });
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error obteniendo dentistas:', error);
    return res.status(500).json({ message: 'No fue posible cargar dentistas.' });
  }
});

router.get('/google-calendar/status', authenticate, requireRole('admin', 'dentista'), (_req, res) => {
  return res.json(getGoogleCalendarStatus());
});

router.post('/citas', authenticate, requireRole('admin', 'dentista'), async (req, res) => {
  const {
    motivo = '',
    revisionDentista = '',
    costo,
    primeraCita = false,
    fechaHora = '',
    duracionMin = 60,
    estado = 'pendiente',
    idPaciente,
    idDentista,
    agendadaPor
  } = req.body || {};

  const cleanMotivo = String(motivo).trim().toLowerCase();
  const cleanRevision = String(revisionDentista || '').trim().toLowerCase();
  const cleanEstado = String(estado).trim().toLowerCase();
  const estadoInicial = 'pendiente';
  const cleanAgendadaPor = String(agendadaPor || req.user.role).trim().toLowerCase();
  const isFirstAppointment = primeraCita === true || String(primeraCita || '').toLowerCase() === 'true';

  const parsedCosto = Number(costo);
  const parsedDuracion = Number(duracionMin);
  const parsedPacienteId = Number(idPaciente);
  const parsedDentistaId = Number(idDentista);
  const normalizedDateTime = parseDateTime(fechaHora);

  if (!MOTIVOS_CITA.includes(cleanMotivo)) {
    return res.status(400).json({ message: 'Selecciona un motivo valido de la lista.' });
  }

  if (!ESTADOS_CITA.includes(cleanEstado)) {
    return res.status(400).json({ message: 'Selecciona un estado de cita valido.' });
  }

  if (!AGENDADA_POR_VALUES.includes(cleanAgendadaPor)) {
    return res.status(400).json({ message: 'El rol de agenda no es valido.' });
  }

  if (!isFirstAppointment && (!Number.isFinite(parsedCosto) || parsedCosto <= 0)) {
    return res.status(400).json({ message: 'El costo debe ser mayor a cero.' });
  }

  if (!Number.isInteger(parsedDuracion) || parsedDuracion < 15 || parsedDuracion > 300) {
    return res.status(400).json({ message: 'La duracion debe estar entre 15 y 300 minutos.' });
  }

  if (!Number.isInteger(parsedPacienteId) || parsedPacienteId <= 0) {
    return res.status(400).json({ message: 'Selecciona un paciente valido.' });
  }

  if (!Number.isInteger(parsedDentistaId) || parsedDentistaId <= 0) {
    return res.status(400).json({ message: 'Selecciona un dentista valido.' });
  }

  if (!normalizedDateTime) {
    return res.status(400).json({ message: 'La fecha/hora de cita no es valida.' });
  }

  if (req.user.role === 'dentista' && cleanAgendadaPor !== 'dentista') {
    return res.status(403).json({ message: 'Un dentista solo puede agendar como dentista.' });
  }

  if (cleanAgendadaPor === 'dentista' && !OPCIONES_DENTISTA.includes(cleanRevision)) {
    return res.status(400).json({
      message: 'Cuando agenda un dentista, debes seleccionar la opcion de revision correspondiente.'
    });
  }

  try {
    const [patientRows] = await pool.query(
      'SELECT id_paciente, nombre, correo FROM pacientes WHERE id_paciente = ? LIMIT 1',
      [parsedPacienteId]
    );

    if (patientRows.length === 0) {
      return res.status(400).json({ message: 'El paciente seleccionado no existe.' });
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
      startDateTime: normalizedDateTime,
      durationMin: parsedDuracion
    });

    if (hasConflict) {
      return res.status(409).json({
        message: 'Ese dentista ya tiene una cita en ese horario. Elige otra hora o dentista.'
      });
    }

    const patient = patientRows[0];
    const dentist = dentistRows[0];
    const appointmentCost = isFirstAppointment
      ? FIRST_PATIENT_APPOINTMENT_COST
      : parsedCosto;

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
        cleanAgendadaPor === 'dentista' ? cleanRevision : null,
        cleanAgendadaPor,
        appointmentCost,
        normalizedDateTime,
        parsedDuracion,
        estadoInicial,
        parsedPacienteId,
        parsedDentistaId
      ]
    );

    const googleCalendarResult = await createGoogleCalendarEvent({
      citaId: result.insertId,
      motivo: cleanMotivo,
      revisionDentista: cleanAgendadaPor === 'dentista' ? cleanRevision : '',
      costo: appointmentCost,
      estado: estadoInicial,
      fechaHora: normalizedDateTime,
      duracionMin: parsedDuracion,
      paciente: {
        nombre: patient.nombre,
        correo: patient.correo
      },
      dentista: {
        nombre: dentist.nombre,
        correo: dentist.correo
      },
      agendadaPor: cleanAgendadaPor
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

    let googleWarning = null;

    if (!googleCalendarResult.synced) {
      if (googleCalendarResult.reason === 'calendar_disabled') {
        googleWarning = 'Google Calendar esta desactivado en el backend.';
      } else if (googleCalendarResult.reason === 'missing_credentials') {
        googleWarning = 'Faltan credenciales de Google Calendar en el backend.';
      } else if (googleCalendarResult.reason === 'invalid_datetime') {
        googleWarning = 'No se pudo interpretar la fecha/hora para Google Calendar.';
      } else {
        googleWarning = 'La cita se guardo en la base de datos, pero Google Calendar no pudo enviar invitaciones.';
      }
    }

    const emailResult = await sendAppointmentConfirmationEmail({
      recipientEmail: patient.correo,
      recipientName: patient.nombre,
      citaId: result.insertId,
      motivo: cleanMotivo,
      fechaHora: normalizedDateTime,
      costo: appointmentCost,
      dentistaNombre: dentist.nombre
    });

    const emailWarning = emailResult.ok
      ? null
      : 'La cita fue creada, pero no se pudo enviar el correo de confirmacion.';

    return res.status(201).json({
      message: googleCalendarResult.synced
        ? 'Cita agendada y sincronizada con Google Calendar.'
        : 'Cita agendada correctamente en la base de datos.',
      citaId: result.insertId,
      cita: {
        idCita: result.insertId,
        idPaciente: parsedPacienteId,
        idDentista: parsedDentistaId,
        estado: estadoInicial,
        costo: appointmentCost,
        primeraCita: isFirstAppointment
      },
      payment: {
        required: true,
        status: 'pending',
        message: 'La cita inicia como pendiente y se confirma automaticamente cuando Stripe reporta pago completado.'
      },
      googleCalendar: {
        synced: Boolean(googleCalendarResult.synced),
        skipped: Boolean(googleCalendarResult.skipped),
        eventLink: googleCalendarResult.eventLink || null,
        reason: googleCalendarResult.reason || null,
        warning: googleWarning
      },
      notifications: {
        confirmationEmailSent: Boolean(emailResult.ok),
        warning: emailWarning
      }
    });
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error agendando cita:', error);
    return res.status(500).json({ message: 'No fue posible agendar la cita.' });
  }
});

router.delete('/citas/:idCita', authenticate, requireRole('admin', 'dentista'), async (req, res) => {
  const parsedCitaId = Number(req.params.idCita);

  if (!Number.isInteger(parsedCitaId) || parsedCitaId <= 0) {
    return res.status(400).json({ message: 'La cita seleccionada no es valida.' });
  }

  try {
    const [rows] = await pool.query(
      `SELECT id_cita, id_dentista
       FROM citas
       WHERE id_cita = ?
       LIMIT 1`,
      [parsedCitaId]
    );

    if (rows.length === 0) {
      return res.status(404).json({ message: 'La cita no existe.' });
    }

    if (req.user.role === 'dentista' && Number(rows[0].id_dentista) !== Number(req.user.profileId)) {
      return res.status(403).json({ message: 'No puedes eliminar citas asignadas a otro dentista.' });
    }

    await pool.query('DELETE FROM citas WHERE id_cita = ?', [parsedCitaId]);

    return res.json({ message: 'Cita eliminada correctamente.' });
  } catch (error) {
    if (error?.code === 'ER_ROW_IS_REFERENCED_2') {
      return res.status(409).json({
        message: 'No se puede eliminar la cita porque tiene pagos asociados. Marca la cita como cancelada.'
      });
    }

    // eslint-disable-next-line no-console
    console.error('Error eliminando cita:', error);
    return res.status(500).json({ message: 'No fue posible eliminar la cita.' });
  }
});

module.exports = router;
