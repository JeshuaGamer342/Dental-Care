import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './Header.css';

const Header = () => {
  const { currentUser, isAuthenticated, isAdmin, isDentista, logout } = useAuth();

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo">
          <h1>DentalCare</h1>
        </Link>

        <nav className="nav-main" aria-label="Navegacion principal">
          <Link to="/">Inicio</Link>
          <Link to="/tratamientos">Tratamientos</Link>
          <Link to="/equipo">Equipo</Link>
          <Link to="/resultados">Resultados</Link>
        </nav>

        <div className="nav-actions">
          {(isAdmin || isDentista) && <Link to="/admin" className="admin-link">Panel Dentista</Link>}
          {isAuthenticated && !isAdmin && !isDentista && <Link to="/mi-panel" className="admin-link">Mi Panel</Link>}
          {!isAuthenticated ? (
            <>
              <Link to="/login" className="auth-link">Iniciar sesión</Link>
              <Link to="/registro" className="auth-link auth-link-register">Registro</Link>
            </>
          ) : (
            <>
              <span className="user-chip">Hola, {currentUser?.nombre}</span>
              <button type="button" className="logout-btn" onClick={logout}>Cerrar sesión</button>
            </>
          )}
          <Link to="/contacto" className="btn-cita">CONSULTAR CITA</Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
