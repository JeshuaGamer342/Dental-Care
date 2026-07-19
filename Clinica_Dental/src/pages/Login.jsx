import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './AuthPages.css';

const sanitizeEmail = (value) => {
  const cleanedValue = value.toLowerCase().replace(/[^a-z0-9.@]/g, '');
  const [localPart = '', ...domainParts] = cleanedValue.split('@');

  if (domainParts.length === 0) {
    return localPart;
  }

  return `${localPart}@${domainParts.join('')}`;
};

const Login = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { login, isAuthenticated, currentUser, demoAdminCredentials } = useAuth();

  const [formData, setFormData] = useState({
    email: location.state?.email || '',
    password: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [info, setInfo] = useState(
    location.state?.registered ? 'Cuenta creada correctamente. Ahora inicia sesion.' : ''
  );

  useEffect(() => {
    if (isAuthenticated && currentUser) {
      navigate(currentUser.role === 'admin' ? '/admin' : '/', { replace: true });
    }
  }, [isAuthenticated, currentUser, navigate]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    let nextValue = value;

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
    setInfo('');
    setLoading(true);

    const result = await login(formData);

    if (!result.ok) {
      setError(result.message);
      setLoading(false);
      return;
    }

    const requestedPath = location.state?.from;

    if (requestedPath && result.user.role === 'admin') {
      navigate(requestedPath, { replace: true });
      setLoading(false);
      return;
    }

    navigate(result.user.role === 'admin' ? '/admin' : '/', { replace: true });
    setLoading(false);
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1>Iniciar sesion</h1>
        <p>Accede a tu cuenta para gestionar tu experiencia en la clinica.</p>

        {info && <p className="auth-info">{info}</p>}
        {error && <p className="auth-error">{error}</p>}

        <form className="auth-form" onSubmit={handleSubmit}>
          <label htmlFor="login-email">Email</label>
          <input
            id="login-email"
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

          <label htmlFor="login-password">Contrasena</label>
          <input
            id="login-password"
            name="password"
            type="password"
            value={formData.password}
            onChange={handleChange}
            autoComplete="current-password"
            required
          />

          <button type="submit" disabled={loading}>{loading ? 'Ingresando...' : 'Iniciar sesion'}</button>
        </form>

        <p className="auth-switch">
          No tienes cuenta? <Link to="/registro">Crear una cuenta</Link>
        </p>

        <div className="auth-demo-box">
          <h2>Cuenta admin demo</h2>
          <p>
            <strong>Email:</strong> {demoAdminCredentials.email}
          </p>
          <p>
            <strong>Contrasena:</strong> {demoAdminCredentials.password}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
