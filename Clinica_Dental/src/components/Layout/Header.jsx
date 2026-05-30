import { Link } from 'react-router-dom';
import './Header.css';

const Header = () => {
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
          <Link to="/contacto" className="btn-cita">PIDE CITA GRATIS</Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
