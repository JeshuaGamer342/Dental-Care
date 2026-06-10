import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './AuthPages.css';

const sanitizeDigits = (value, maxLength) => value.replace(/\D/g, '').slice(0, maxLength);
const sanitizeName = (value) => value.replace(/[^A-Za-zÁÉÍÓÚáéíóúÑñ ]/g, '');
const sanitizeEmail = (value) => {
  const cleanedValue = value.toLowerCase().replace(/[^a-z0-9.@]/g, '');
  const [localPart = '', ...domainParts] = cleanedValue.split('@');

  if (domainParts.length === 0) {
    return localPart;
  }

  return `${localPart}@${domainParts.join('')}`;
};

const Registro = () => {
  const navigate = useNavigate();
  const { register, isAuthenticated } = useAuth();

  const [formData, setFormData] = useState({
    nombre: '',
    fechaCumpleanos: '',
    telefono: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    let nextValue = value;

    if (name === 'nombre') {
      nextValue = sanitizeName(value);
    }

    if (name === 'fechaCumpleanos') {
      nextValue = sanitizeDigits(value, 8);
    }

    if (name === 'telefono') {
      nextValue = sanitizeDigits(value, 15);
    }

    if (name === 'email') {
      nextValue = sanitizeEmail(value);
    }

    setFormData((currentData) => ({
      ...currentData,
      [name]: nextValue
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('Las contrasenas no coinciden.');
      return;
    }

    const result = register({
      nombre: formData.nombre,
      fechaCumpleanos: formData.fechaCumpleanos,
      telefono: formData.telefono,
      email: formData.email,
      password: formData.password
    });

    if (!result.ok) {
      setError(result.message);
      return;
    }

    navigate('/login', {
      replace: true,
      state: {
        registered: true,
        email: formData.email
      }
    });
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1>Crear cuenta</h1>
        <p>Registra tus datos para iniciar sesion en el portal de la clinica.</p>

        {error && <p className="auth-error">{error}</p>}

        <form className="auth-form" onSubmit={handleSubmit}>
          <label htmlFor="register-name">Nombre completo</label>
          <input
            id="register-name"
            name="nombre"
            type="text"
            value={formData.nombre}
            onChange={handleChange}
            autoComplete="name"
            pattern="[A-Za-zÁÉÍÓÚáéíóúÑñ ]+"
            required
          />

          <label htmlFor="register-birthday">Fecha de cumpleanos</label>
          <input
            id="register-birthday"
            name="fechaCumpleanos"
            type="text"
            value={formData.fechaCumpleanos}
            onChange={handleChange}
            inputMode="numeric"
            pattern="\d{8}"
            maxLength={8}
            placeholder="DDMMAAAA"
            required
          />

          <label htmlFor="register-phone">Numero de telefono</label>
          <input
            id="register-phone"
            name="telefono"
            type="text"
            value={formData.telefono}
            onChange={handleChange}
            autoComplete="tel"
            inputMode="numeric"
            pattern="\d{8,15}"
            maxLength={15}
            placeholder="Ej. 526531234567"
            required
          />

          <label htmlFor="register-email">Email</label>
          <input
            id="register-email"
            name="email"
            type="text"
            value={formData.email}
            onChange={handleChange}
            autoComplete="email"
            inputMode="email"
            pattern="[A-Za-z0-9.]+@[A-Za-z0-9.]+"
            placeholder="usuario@dominio.com"
            required
          />

          <label htmlFor="register-password">Contrasena</label>
          <input
            id="register-password"
            name="password"
            type="password"
            value={formData.password}
            onChange={handleChange}
            autoComplete="new-password"
            required
          />

          <label htmlFor="register-confirm-password">Confirmar contrasena</label>
          <input
            id="register-confirm-password"
            name="confirmPassword"
            type="password"
            value={formData.confirmPassword}
            onChange={handleChange}
            autoComplete="new-password"
            required
          />

          <button type="submit">Crear cuenta</button>
        </form>

        <p className="auth-switch">
          Ya tienes cuenta? <Link to="/login">Iniciar sesion</Link>
        </p>

        <p className="auth-note">
          Fecha y telefono solo aceptan numeros. El email permite letras, numeros, puntos y @.
        </p>
      </div>
    </div>
  );
};

export default Registro;
