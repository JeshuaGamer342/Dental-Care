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

const formatDateYMD = (dateValue) => {
  const year = dateValue.getFullYear();
  const month = String(dateValue.getMonth() + 1).padStart(2, '0');
  const day = String(dateValue.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
};

const getBirthdayDateBounds = (maxYears = 100) => {
  const now = new Date();
  const todayDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const oldestAllowedDate = new Date(todayDate);
  oldestAllowedDate.setFullYear(oldestAllowedDate.getFullYear() - maxYears);

  return {
    min: formatDateYMD(oldestAllowedDate),
    max: formatDateYMD(todayDate)
  };
};

const Registro = () => {
  const navigate = useNavigate();
  const { register, isAuthenticated } = useAuth();
  const birthdayDateBounds = getBirthdayDateBounds();

  const [formData, setFormData] = useState({
    nombre: '',
    fechaCumpleanos: '',
    telefono: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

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

    if (name === 'telefono') {
      nextValue = sanitizeDigits(value, 10);
    }

    if (name === 'email') {
      nextValue = sanitizeEmail(value);
    }

    setFormData((currentData) => ({
      ...currentData,
      [name]: nextValue
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setLoading(true);

    if (formData.password !== formData.confirmPassword) {
      setError('Las contrasenas no coinciden.');
      setLoading(false);
      return;
    }

    const result = await register({
      nombre: formData.nombre,
      fechaCumpleanos: formData.fechaCumpleanos,
      telefono: formData.telefono,
      email: formData.email,
      password: formData.password
    });

    if (!result.ok) {
      setError(result.message);
      setLoading(false);
      return;
    }

    navigate('/login', {
      replace: true,
      state: {
        registered: true,
        email: formData.email
      }
    });

    setLoading(false);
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

          <label htmlFor="register-birthday">Fecha de nacimiento</label>
          <input
            id="register-birthday"
            name="fechaCumpleanos"
            type="date"
            value={formData.fechaCumpleanos}
            onChange={handleChange}
            min={birthdayDateBounds.min}
            max={birthdayDateBounds.max}
            required
          />

          <label htmlFor="register-phone">Numero de telefono</label>
          <input
            id="register-phone"
            name="telefono"
            type="tel"
            value={formData.telefono}
            onChange={handleChange}
            autoComplete="tel"
            inputMode="numeric"
            pattern="\d{10}"
            maxLength={10}
            placeholder="Ej. 9284300642"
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

          <button type="submit" disabled={loading}>{loading ? 'Creando...' : 'Crear cuenta'}</button>
        </form>

        <p className="auth-switch">
          Ya tienes cuenta? <Link to="/login">Iniciar sesion</Link>
        </p>

        <p className="auth-note">
          La fecha se selecciona desde calendario (maximo 100 anos) y el telefono debe tener 10 digitos.
        </p>
      </div>
    </div>
  );
};

export default Registro;
