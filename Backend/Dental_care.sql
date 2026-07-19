DROP DATABASE IF EXISTS clinica_dental;
CREATE DATABASE clinica_dental;

USE clinica_dental;

CREATE TABLE pacientes (
    id_paciente INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    fecha_cumpleanos DATE,
    numero VARCHAR(20),
    correo VARCHAR(100) UNIQUE,
    password_hash VARCHAR(255)
);

CREATE TABLE dentistas (
    id_dentista INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    correo VARCHAR(100) UNIQUE,
    titulo VARCHAR(100),
    password_hash VARCHAR(255),
    es_admin TINYINT(1) DEFAULT 0
);

CREATE TABLE citas (
    id_cita INT AUTO_INCREMENT PRIMARY KEY,
    motivo ENUM(
        'dolor de diente',
        'tratamiento dental',
        'limpieza dental',
        'odontologia general',
        'invisalign',
        'implantes dentales',
        'carillas dentales',
        'blanqueamiento dental',
        'ortodoncia',
        'endodoncia',
        'periodoncia',
        'cirugia oral'
    ) NOT NULL,
    revision_dentista ENUM('revision (tratamiento realizado)') DEFAULT NULL,
    agendada_por ENUM('admin', 'dentista', 'paciente') DEFAULT 'admin',
    costo DECIMAL(10,2) NOT NULL,
    fecha_hora DATETIME NOT NULL,
    duracion_min INT DEFAULT 60,
    estado ENUM('pendiente', 'confirmada', 'completada', 'cancelada') DEFAULT 'pendiente',
    google_event_id VARCHAR(255),
    google_event_link VARCHAR(500),
    id_paciente INT,
    id_dentista INT,
    FOREIGN KEY (id_paciente) REFERENCES pacientes(id_paciente),
    FOREIGN KEY (id_dentista) REFERENCES dentistas(id_dentista)
);

CREATE TABLE pagos_citas (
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
);

CREATE TABLE auth_otps (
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
);

INSERT INTO dentistas (nombre, correo, titulo, password_hash, es_admin)
VALUES (
    'Admin DentalCare',
    'admin@dentalcare.com',
    'Odontologo General',
    '$2b$10$DESXYLj85No3Oi.6qS6O..rCqIaI5hZWghuSLevFo3LrYDoNf9g8m',
    1
);

INSERT INTO dentistas (nombre, correo, titulo, password_hash, es_admin)
VALUES
('Dra. Laura Benitez', 'laura.benitez@dentalcare.com', 'Especialista en Ortodoncia', '$2b$10$b2kk2OG33ikqT91Y.VMneeE2Gq9Q3VGjeF04u0B9HXSaH/OsMCZ1G', 0),
('Dr. Marco Salazar', 'marco.salazar@dentalcare.com', 'Especialista en Implantologia', '$2b$10$b2kk2OG33ikqT91Y.VMneeE2Gq9Q3VGjeF04u0B9HXSaH/OsMCZ1G', 0);

INSERT INTO pacientes (nombre, fecha_cumpleanos, numero, correo, password_hash)
VALUES
('Mariana Lopez', '1994-05-12', '526531234567', 'mariana.lopez@email.com', '$2b$10$b2kk2OG33ikqT91Y.VMneeE2Gq9Q3VGjeF04u0B9HXSaH/OsMCZ1G'),
('Jose Ramirez', '1989-11-03', '526531998877', 'jose.ramirez@email.com', '$2b$10$b2kk2OG33ikqT91Y.VMneeE2Gq9Q3VGjeF04u0B9HXSaH/OsMCZ1G'),
('Carolina Mendez', '1996-08-25', '526531112233', 'carolina.mendez@email.com', '$2b$10$b2kk2OG33ikqT91Y.VMneeE2Gq9Q3VGjeF04u0B9HXSaH/OsMCZ1G');

INSERT INTO citas (motivo, revision_dentista, agendada_por, costo, fecha_hora, duracion_min, estado, id_paciente, id_dentista)
VALUES
('invisalign', NULL, 'admin', 2200.00, '2026-06-10 09:30:00', 60, 'confirmada', 1, 2),
('implantes dentales', NULL, 'admin', 1800.00, '2026-06-10 12:00:00', 45, 'pendiente', 2, 3),
('blanqueamiento dental', NULL, 'admin', 1500.00, '2026-06-11 10:15:00', 60, 'completada', 3, 2),
('periodoncia', 'revision (tratamiento realizado)', 'dentista', 1200.00, '2026-06-11 16:45:00', 45, 'confirmada', 2, 3);
