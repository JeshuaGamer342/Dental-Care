import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './Header.css';

const Header = () => {
  const { currentUser, isAuthenticated, isAdmin, logout } = useAuth();

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo">
          <h1>DentalCare</h1>
        </Link>
        
        <nav className="nav">
          <Link to="/">Inicio</Link>
          <Link to="/tratamientos">Tratamientos</Link>
          <Link to="/equipo">Equipo</Link>
          <Link to="/resultados">Resultados</Link>
          <Link to="/testimonios">Testimonios</Link>
          <Link to="/clinicas">Clínicas</Link>
          {isAdmin && <Link to="/admin" className="admin-link">Panel Admin</Link>}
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
          <Link to="/contacto" className="btn-cita">PIDE CITA GRATIS</Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
