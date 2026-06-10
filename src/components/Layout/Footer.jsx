import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>DentalCare</h3>
          <p>Clínica dental especializada en tratamientos avanzados</p>
        </div>

        <div className="footer-section">
          <h4>Información</h4>
          <ul>
            <li><Link to="/aviso-legal">Aviso Legal</Link></li>
            <li><Link to="/privacidad">Política de Privacidad</Link></li>
            <li><Link to="/cookies">Uso de Cookies</Link></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Tratamientos Destacados</h4>
          <ul>
            <li><Link to="/tratamientos/invisalign">Invisalign</Link></li>
            <li><Link to="/tratamientos/implantes">Implantes Dentales</Link></li>
            <li><Link to="/tratamientos/carillas">Carillas Dentales</Link></li>
            <li><Link to="/tratamientos/blanqueamiento">Blanqueamiento</Link></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Contacto</h4>
          <p>San Luis Rio Colorado, Sonora, México</p>
          <p>+1 928 430 0642</p>
          <p>info@dentalcare.com</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2026 DentalCare - Todos los derechos reservados</p>
      </div>
    </footer>
  );
};

export default Footer;
