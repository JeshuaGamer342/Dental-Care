const express = require('express');
const pool = require('../config/db');
const { authenticate, requireRole } = require('../middleware/auth');
const { getMailerStatus, sendAppointmentCancellationEmail } = require('../services/mailer');

const router = express.Router();

router.get('/status', authenticate, requireRole('admin', 'dentista'), (_req, res) => {
  return res.json(getMailerStatus());
});

router.post('/cancelacion-cita', authenticate, requireRole('admin', 'dentista'), async (req, res) => {
  const { idCita, reason = '' } = req.body || {};

  const parsedCitaId = Number(idCita);

  if (!Number.isInteger(parsedCitaId) || parsedCitaId <= 0) {
    return res.status(400).json({ message: 'La cita seleccionada no es valida.' });
  }

  try {
    const [rows] = await pool.query(
      `SELECT
         c.id_cita,
         c.motivo,
         c.fecha_hora,
         c.estado,
         c.id_dentista,
         p.nombre AS paciente_nombre,
         p.correo AS paciente_correo
       FROM citas c
       LEFT JOIN pacientes p ON p.id_paciente = c.id_paciente
       WHERE c.id_cita = ?
       LIMIT 1`,
      [parsedCitaId]
    );

    if (rows.length === 0) {
      return res.status(404).json({ message: 'La cita no existe.' });
    }

    const cita = rows[0];

    if (req.user.role === 'dentista' && Number(cita.id_dentista) !== Number(req.user.profileId)) {
      return res.status(403).json({ message: 'No puedes cancelar citas asignadas a otro dentista.' });
    }

    if (!cita.paciente_correo) {
      return res.status(400).json({ message: 'La cita no tiene correo de paciente para notificar.' });
    }

    const mailResult = await sendAppointmentCancellationEmail({
      recipientEmail: cita.paciente_correo,
      recipientName: cita.paciente_nombre,
      citaId: cita.id_cita,
      motivo: cita.motivo,
      fechaHora: cita.fecha_hora,
      cancellationReason: String(reason || '').trim()
    });

    if (!mailResult.ok) {
      return res.status(400).json({
        message: mailResult.message,
        reason: mailResult.reason
      });
    }

    await pool.query(
      `UPDATE citas
       SET estado = 'cancelada'
       WHERE id_cita = ?`,
      [parsedCitaId]
    );

    return res.json({
      message: 'Cita cancelada y correo de cancelacion enviado correctamente.',
      citaEstado: 'cancelada',
      mailId: mailResult.id || null
    });
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error enviando correo de cancelacion:', error);
    return res.status(500).json({ message: 'No fue posible enviar el correo de cancelacion.' });
  }
});

module.exports = router;
