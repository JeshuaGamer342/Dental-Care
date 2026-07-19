const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { randomInt, createHash } = require('crypto');
const pool = require('../config/db');
const { authenticate } = require('../middleware/auth');
const { sendOtpEmail, getMailerStatus } = require('../services/mailer');
const {
  EMAIL_PATTERN,
  NAME_PATTERN,
  sanitizeName,
  sanitizeEmail,
  sanitizeDigits,
  parseBirthday,
  isValidDateYMD,
  isDateNotFutureYMD,
  isBirthdayWithinMaxAge
} = require('../utils/validators');

const router = express.Router();

const signToken = (payload) => jwt.sign(payload, process.env.JWT_SECRET || 'dev_secret_change_me', {
  expiresIn: '8h'
});

const OTP_LENGTH = 6;
const OTP_PURPOSES = new Set(['login']);
const OTP_EXPIRES_MINUTES = Number.isInteger(Number(process.env.OTP_EXPIRES_MINUTES))
  && Number(process.env.OTP_EXPIRES_MINUTES) >= 1
  && Number(process.env.OTP_EXPIRES_MINUTES) <= 30
  ? Number(process.env.OTP_EXPIRES_MINUTES)
  : 5;
const OTP_MAX_ATTEMPTS = Number.isInteger(Number(process.env.OTP_MAX_ATTEMPTS))
  && Number(process.env.OTP_MAX_ATTEMPTS) >= 1
  && Number(process.env.OTP_MAX_ATTEMPTS) <= 10
  ? Number(process.env.OTP_MAX_ATTEMPTS)
  : 5;
const OTP_RATE_LIMIT_WINDOW_MINUTES = Number.isInteger(Number(process.env.OTP_RATE_LIMIT_WINDOW_MINUTES))
  && Number(process.env.OTP_RATE_LIMIT_WINDOW_MINUTES) >= 1
  && Number(process.env.OTP_RATE_LIMIT_WINDOW_MINUTES) <= 60
  ? Number(process.env.OTP_RATE_LIMIT_WINDOW_MINUTES)
  : 10;
const OTP_MAX_REQUESTS_PER_WINDOW = Number.isInteger(Number(process.env.OTP_MAX_REQUESTS_PER_WINDOW))
  && Number(process.env.OTP_MAX_REQUESTS_PER_WINDOW) >= 1
  && Number(process.env.OTP_MAX_REQUESTS_PER_WINDOW) <= 20
  ? Number(process.env.OTP_MAX_REQUESTS_PER_WINDOW)
  : 3;
const MAX_BIRTHDAY_YEARS = 100;

const generateOtpCode = () => String(randomInt(0, 1000000)).padStart(OTP_LENGTH, '0');

const toSqlDateTime = (dateValue) => new Date(dateValue).toISOString().slice(0, 19).replace('T', ' ');

const hashOtpCode = ({ email, purpose, code }) => {
  const otpPepper = String(process.env.OTP_PEPPER || process.env.JWT_SECRET || 'dentalcare_otp_pepper');

  return createHash('sha256')
    .update(`${otpPepper}|${String(email || '').trim().toLowerCase()}|${String(purpose || '').trim().toLowerCase()}|${String(code || '').trim()}`)
    .digest('hex');
};

const findAuthUserByEmail = async (cleanEmail) => {
  const [dentistRows] = await pool.query(
    `SELECT id_dentista, nombre, correo, password_hash, es_admin
     FROM dentistas
     WHERE correo = ?
     LIMIT 1`,
    [cleanEmail]
  );

  const dentist = dentistRows[0];

  if (dentist) {
    const role = dentist.es_admin ? 'admin' : 'dentista';

    return {
      id: dentist.id_dentista,
      nombre: dentist.nombre,
      email: dentist.correo,
      role,
      profileId: dentist.id_dentista,
      passwordHash: dentist.password_hash || ''
    };
  }

  const [patientRows] = await pool.query(
    `SELECT id_paciente, nombre, correo, password_hash
     FROM pacientes
     WHERE correo = ?
     LIMIT 1`,
    [cleanEmail]
  );

  const patient = patientRows[0];

  if (!patient) {
    return null;
  }

  return {
    id: patient.id_paciente,
    nombre: patient.nombre,
    email: patient.correo,
    role: 'paciente',
    profileId: patient.id_paciente,
    passwordHash: patient.password_hash || ''
  };
};

const loadSessionUser = async (role, profileId) => {
  if (role === 'admin' || role === 'dentista') {
    const [rows] = await pool.query(
      'SELECT id_dentista, nombre, correo, es_admin FROM dentistas WHERE id_dentista = ? LIMIT 1',
      [profileId]
    );

    const dentist = rows[0];

    if (!dentist) {
      return null;
    }

    return {
      id: dentist.id_dentista,
      nombre: dentist.nombre,
      email: dentist.correo,
      role: dentist.es_admin ? 'admin' : 'dentista',
      profileId: dentist.id_dentista
    };
  }

  const [rows] = await pool.query(
    'SELECT id_paciente, nombre, correo FROM pacientes WHERE id_paciente = ? LIMIT 1',
    [profileId]
  );

  const patient = rows[0];

  if (!patient) {
    return null;
  }

  return {
    id: patient.id_paciente,
    nombre: patient.nombre,
    email: patient.correo,
    role: 'paciente',
    profileId: patient.id_paciente
  };
};

router.post('/register', async (req, res) => {
  const {
    nombre = '',
    fechaCumpleanos = '',
    telefono = '',
    email = '',
    password = ''
  } = req.body || {};

  const cleanName = sanitizeName(nombre);
  const cleanEmail = sanitizeEmail(email);
  const cleanPhone = sanitizeDigits(telefono, 10);
  const birthdayYMD = parseBirthday(fechaCumpleanos);
  const cleanPassword = String(password).trim();

  if (!cleanName || !cleanEmail || !cleanPhone || !birthdayYMD || !cleanPassword) {
    return res.status(400).json({ message: 'Completa todos los campos obligatorios.' });
  }

  if (!NAME_PATTERN.test(cleanName)) {
    return res.status(400).json({ message: 'El nombre solo puede contener letras y espacios.' });
  }

  if (!isValidDateYMD(birthdayYMD)) {
    return res.status(400).json({ message: 'La fecha de cumpleanos no es valida.' });
  }

  if (!isDateNotFutureYMD(birthdayYMD)) {
    return res.status(400).json({ message: 'La fecha de cumpleanos no puede estar en el futuro.' });
  }

  if (!isBirthdayWithinMaxAge(birthdayYMD, MAX_BIRTHDAY_YEARS)) {
    return res.status(400).json({ message: 'La fecha de cumpleanos debe estar dentro de los ultimos 100 anos.' });
  }

  if (cleanPhone.length !== 10) {
    return res.status(400).json({ message: 'El numero telefonico debe tener exactamente 10 digitos.' });
  }

  if (!EMAIL_PATTERN.test(cleanEmail)) {
    return res.status(400).json({ message: 'El correo electronico no es valido.' });
  }

  if (cleanPassword.length < 6) {
    return res.status(400).json({ message: 'La contrasena debe tener al menos 6 caracteres.' });
  }

  try {
    const [existingPatients] = await pool.query(
      'SELECT id_paciente FROM pacientes WHERE correo = ? LIMIT 1',
      [cleanEmail]
    );
    const [existingDentists] = await pool.query(
      'SELECT id_dentista FROM dentistas WHERE correo = ? LIMIT 1',
      [cleanEmail]
    );

    if (existingPatients.length > 0 || existingDentists.length > 0) {
      return res.status(409).json({ message: 'Este correo ya esta registrado.' });
    }

    const passwordHash = await bcrypt.hash(cleanPassword, 10);

    await pool.query(
      `INSERT INTO pacientes (nombre, fecha_cumpleanos, numero, correo, password_hash)
       VALUES (?, ?, ?, ?, ?)`,
      [cleanName, birthdayYMD, cleanPhone, cleanEmail, passwordHash]
    );

    return res.status(201).json({ message: 'Cuenta creada correctamente.' });
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error en registro:', error);
    return res.status(500).json({ message: 'No fue posible crear la cuenta.' });
  }
});

router.post('/login', async (req, res) => {
  const { email = '', password = '' } = req.body || {};

  const cleanEmail = sanitizeEmail(email);
  const cleanPassword = String(password).trim();

  if (!cleanEmail || !cleanPassword) {
    return res.status(400).json({ message: 'Ingresa correo y contrasena.' });
  }

  try {
    const authUser = await findAuthUserByEmail(cleanEmail);

    if (authUser && authUser.passwordHash && await bcrypt.compare(cleanPassword, authUser.passwordHash)) {
      const user = {
        id: authUser.id,
        nombre: authUser.nombre,
        email: authUser.email,
        role: authUser.role,
        profileId: authUser.profileId
      };

      const token = signToken({
        role: authUser.role,
        profileId: authUser.profileId
      });

      return res.json({ token, user });
    }

    return res.status(401).json({ message: 'Credenciales incorrectas.' });
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error en login:', error);
    return res.status(500).json({ message: 'No fue posible iniciar sesion.' });
  }
});

router.post('/otp/request', async (req, res) => {
  const { email = '', purpose = 'login' } = req.body || {};

  const cleanEmail = sanitizeEmail(email);
  const cleanPurpose = String(purpose || 'login').trim().toLowerCase();

  if (!cleanEmail || !EMAIL_PATTERN.test(cleanEmail)) {
    return res.status(400).json({ message: 'Ingresa un correo valido.' });
  }

  if (!OTP_PURPOSES.has(cleanPurpose)) {
    return res.status(400).json({ message: 'El proposito de OTP no es valido.' });
  }

  const mailerStatus = getMailerStatus();

  if (!mailerStatus.connected) {
    return res.status(400).json({
      message: 'El servicio de correo no esta disponible para OTP.',
      reason: 'mailer_not_connected'
    });
  }

  try {
    const authUser = await findAuthUserByEmail(cleanEmail);

    if (!authUser) {
      return res.status(404).json({ message: 'No existe una cuenta con ese correo.' });
    }

    const [rateRows] = await pool.query(
      `SELECT COUNT(*) AS total
       FROM auth_otps
       WHERE email = ?
         AND purpose = ?
         AND created_at >= DATE_SUB(NOW(), INTERVAL ${OTP_RATE_LIMIT_WINDOW_MINUTES} MINUTE)`,
      [cleanEmail, cleanPurpose]
    );

    const recentRequests = Number(rateRows[0]?.total || 0);

    if (recentRequests >= OTP_MAX_REQUESTS_PER_WINDOW) {
      return res.status(429).json({
        message: `Demasiados intentos. Espera ${OTP_RATE_LIMIT_WINDOW_MINUTES} minutos para solicitar otro codigo.`
      });
    }

    const otpCode = generateOtpCode();
    const codeHash = hashOtpCode({ email: cleanEmail, purpose: cleanPurpose, code: otpCode });
    const expiresAt = new Date(Date.now() + (OTP_EXPIRES_MINUTES * 60 * 1000));

    await pool.query(
      `UPDATE auth_otps
       SET used_at = NOW(), updated_at = NOW()
       WHERE email = ?
         AND purpose = ?
         AND used_at IS NULL`,
      [cleanEmail, cleanPurpose]
    );

    const [insertResult] = await pool.query(
      `INSERT INTO auth_otps (email, purpose, code_hash, expires_at, attempts, max_attempts)
       VALUES (?, ?, ?, ?, 0, ?)`,
      [cleanEmail, cleanPurpose, codeHash, toSqlDateTime(expiresAt), OTP_MAX_ATTEMPTS]
    );

    const mailResult = await sendOtpEmail({
      recipientEmail: cleanEmail,
      recipientName: authUser.nombre,
      otpCode,
      expiresInMinutes: OTP_EXPIRES_MINUTES,
      purpose: cleanPurpose
    });

    if (!mailResult.ok) {
      await pool.query(
        `UPDATE auth_otps
         SET used_at = NOW(), updated_at = NOW()
         WHERE id_otp = ?`,
        [insertResult.insertId]
      ).catch(() => null);

      return res.status(400).json({
        message: mailResult.message,
        reason: mailResult.reason
      });
    }

    return res.json({
      message: 'Codigo OTP enviado correctamente.',
      expiresInMinutes: OTP_EXPIRES_MINUTES
    });
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error solicitando OTP:', error);
    return res.status(500).json({ message: 'No fue posible generar el codigo OTP.' });
  }
});

router.post('/otp/verify', async (req, res) => {
  const { email = '', code = '', purpose = 'login' } = req.body || {};

  const cleanEmail = sanitizeEmail(email);
  const cleanPurpose = String(purpose || 'login').trim().toLowerCase();
  const cleanCode = sanitizeDigits(String(code || ''), OTP_LENGTH);

  if (!cleanEmail || !EMAIL_PATTERN.test(cleanEmail)) {
    return res.status(400).json({ message: 'Ingresa un correo valido.' });
  }

  if (!OTP_PURPOSES.has(cleanPurpose)) {
    return res.status(400).json({ message: 'El proposito de OTP no es valido.' });
  }

  if (cleanCode.length !== OTP_LENGTH) {
    return res.status(400).json({ message: 'El codigo OTP no es valido.' });
  }

  try {
    const [rows] = await pool.query(
      `SELECT id_otp, code_hash, expires_at, attempts, max_attempts
       FROM auth_otps
       WHERE email = ?
         AND purpose = ?
         AND used_at IS NULL
       ORDER BY id_otp DESC
       LIMIT 1`,
      [cleanEmail, cleanPurpose]
    );

    if (rows.length === 0) {
      return res.status(400).json({ message: 'No existe un codigo OTP activo para ese correo.' });
    }

    const otpRecord = rows[0];
    const currentAttempts = Number(otpRecord.attempts || 0);
    const maxAttempts = Number(otpRecord.max_attempts || OTP_MAX_ATTEMPTS);

    if (currentAttempts >= maxAttempts) {
      return res.status(429).json({ message: 'El codigo OTP excedio el numero maximo de intentos.' });
    }

    const expiresAt = new Date(otpRecord.expires_at);

    if (Number.isNaN(expiresAt.getTime()) || expiresAt.getTime() < Date.now()) {
      await pool.query(
        `UPDATE auth_otps
         SET used_at = NOW(), updated_at = NOW()
         WHERE id_otp = ?`,
        [otpRecord.id_otp]
      ).catch(() => null);

      return res.status(400).json({ message: 'El codigo OTP expiro. Solicita uno nuevo.' });
    }

    const expectedHash = hashOtpCode({ email: cleanEmail, purpose: cleanPurpose, code: cleanCode });

    if (expectedHash !== String(otpRecord.code_hash || '')) {
      await pool.query(
        `UPDATE auth_otps
         SET attempts = attempts + 1,
             used_at = CASE WHEN attempts + 1 >= max_attempts THEN NOW() ELSE used_at END,
             updated_at = NOW()
         WHERE id_otp = ?`,
        [otpRecord.id_otp]
      );

      return res.status(400).json({ message: 'Codigo OTP incorrecto.' });
    }

    await pool.query(
      `UPDATE auth_otps
       SET attempts = attempts + 1, used_at = NOW(), updated_at = NOW()
       WHERE id_otp = ?`,
      [otpRecord.id_otp]
    );

    const authUser = await findAuthUserByEmail(cleanEmail);

    if (!authUser) {
      return res.status(404).json({ message: 'No existe una cuenta asociada al OTP.' });
    }

    const user = {
      id: authUser.id,
      nombre: authUser.nombre,
      email: authUser.email,
      role: authUser.role,
      profileId: authUser.profileId
    };

    const token = signToken({
      role: authUser.role,
      profileId: authUser.profileId
    });

    return res.json({
      message: 'OTP verificado correctamente.',
      token,
      user
    });
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error verificando OTP:', error);
    return res.status(500).json({ message: 'No fue posible verificar el OTP.' });
  }
});

router.get('/me', authenticate, async (req, res) => {
  try {
    const user = await loadSessionUser(req.user.role, req.user.profileId);

    if (!user) {
      return res.status(401).json({ message: 'Sesion invalida.' });
    }

    return res.json({ user });
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error en /me:', error);
    return res.status(500).json({ message: 'No fue posible recuperar la sesion.' });
  }
});

module.exports = router;
