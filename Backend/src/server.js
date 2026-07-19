const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const pool = require('./config/db');
const authRoutes = require('./routes/auth.routes');
const adminRoutes = require('./routes/admin.routes');
const pacienteRoutes = require('./routes/paciente.routes');
const catalogosRoutes = require('./routes/catalogos.routes');
const paymentsRoutes = require('./routes/payments.routes');
const mediaRoutes = require('./routes/media.routes');
const notificationsRoutes = require('./routes/notifications.routes');

dotenv.config();

const app = express();

const ensureColumn = async (tableName, columnName, columnDefinition) => {
  const [rows] = await pool.query(
    `SELECT COUNT(*) AS total
     FROM information_schema.COLUMNS
     WHERE TABLE_SCHEMA = DATABASE()
       AND TABLE_NAME = ?
       AND COLUMN_NAME = ?`,
    [tableName, columnName]
  );

  if (Number(rows[0]?.total || 0) === 0) {
    try {
      await pool.query(`ALTER TABLE ${tableName} ADD COLUMN ${columnName} ${columnDefinition}`);
    } catch (error) {
      // Ignore race condition when hot-reload attempts the same migration concurrently.
      if (error?.code !== 'ER_DUP_FIELDNAME') {
        throw error;
      }
    }
  }
};

const ensureSchema = async () => {
  await ensureColumn('citas', 'google_event_id', 'VARCHAR(255) NULL');
  await ensureColumn('citas', 'google_event_link', 'VARCHAR(500) NULL');

  await pool.query(
    `CREATE TABLE IF NOT EXISTS pagos_citas (
      id_pago INT AUTO_INCREMENT PRIMARY KEY,
      id_cita INT NOT NULL,
      stripe_session_id VARCHAR(255) UNIQUE,
      stripe_payment_intent VARCHAR(255),
      monto DECIMAL(10,2) NOT NULL,
      moneda VARCHAR(10) NOT NULL DEFAULT 'mxn',
      estado ENUM('pending', 'paid', 'failed', 'refunded') DEFAULT 'pending',
      metodo VARCHAR(50) DEFAULT 'stripe_checkout',
      creado_por_rol VARCHAR(20),
      creado_por_id INT,
      metadata_json JSON,
      pagado_en DATETIME NULL,
      creado_en DATETIME DEFAULT CURRENT_TIMESTAMP,
      actualizado_en DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      FOREIGN KEY (id_cita) REFERENCES citas(id_cita)
    )`
  );

  await pool.query(
    `CREATE TABLE IF NOT EXISTS auth_otps (
      id_otp INT AUTO_INCREMENT PRIMARY KEY,
      email VARCHAR(100) NOT NULL,
      purpose VARCHAR(30) NOT NULL,
      code_hash VARCHAR(255) NOT NULL,
      expires_at DATETIME NOT NULL,
      attempts INT NOT NULL DEFAULT 0,
      max_attempts INT NOT NULL DEFAULT 5,
      used_at DATETIME NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      INDEX idx_auth_otps_email_purpose (email, purpose, created_at)
    )`
  );
};

app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  credentials: false
}));

const jsonParser = express.json();

app.use((req, res, next) => {
  if (req.originalUrl.startsWith('/api/payments/webhook')) {
    return next();
  }

  return jsonParser(req, res, next);
});

app.get('/api/health', async (_req, res) => {
  try {
    await pool.query('SELECT 1');
    return res.json({ status: 'ok' });
  } catch {
    return res.status(500).json({ status: 'error', message: 'No hay conexion con la base de datos.' });
  }
});

app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/paciente', pacienteRoutes);
app.use('/api/catalogos', catalogosRoutes);
app.use('/api/payments', paymentsRoutes);
app.use('/api/media', mediaRoutes);
app.use('/api/notifications', notificationsRoutes);

app.use((_req, res) => {
  res.status(404).json({ message: 'Ruta no encontrada.' });
});

const PORT = Number(process.env.PORT || 3001);

const startServer = async () => {
  try {
    await ensureSchema();

    app.listen(PORT, () => {
      // eslint-disable-next-line no-console
      console.log(`Backend API disponible en http://localhost:${PORT}`);
    });
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('No fue posible iniciar el backend:', error);
    process.exit(1);
  }
};

startServer();
