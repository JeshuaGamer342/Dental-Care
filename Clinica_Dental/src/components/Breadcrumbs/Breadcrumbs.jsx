import { Link, useLocation } from 'react-router-dom';
import './Breadcrumbs.css';

const Breadcrumbs = () => {
  const location = useLocation();
  
  // Mapeo de rutas a nombres amigables
  const pathNames = {
    '': 'Inicio',
    'tratamientos': 'Tratamientos',
    'odontologia': 'Odontología General',
    'equipo': 'Equipo',
    'resultados': 'Resultados',
    'contacto': 'Contacto',
    'admin': 'Panel Dentista',
    'mi-panel': 'Mi Panel',
    'login': 'Iniciar sesión',
    'registro': 'Registro',
    'invisalign': 'Invisalign',
    'implantes': 'Implantes Dentales',
    'carillas': 'Carillas Dentales',
    'blanqueamiento': 'Blanqueamiento',
    'cirugia': 'Cirugía Oral',
    'aviso-legal': 'Aviso Legal',
    'privacidad': 'Política de Privacidad',
    'cookies': 'Uso de Cookies'
  };

  // Dividir la ruta en segmentos
  const pathSegments = location.pathname.split('/').filter(segment => segment);

  // Si estamos en la página de inicio, no mostrar breadcrumbs
  if (pathSegments.length === 0) {
    return null;
  }

  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <ol>
        <li>
          <Link to="/">Inicio</Link>
        </li>
        {pathSegments.map((segment, index) => {
          const path = `/${pathSegments.slice(0, index + 1).join('/')}`;
          const isLast = index === pathSegments.length - 1;
          const displayName = pathNames[segment] || segment.charAt(0).toUpperCase() + segment.slice(1);

          return (
            <li key={path}>
              <span className="separator">/</span>
              {isLast ? (
                <span className="current">{displayName}</span>
              ) : (
                <Link to={path}>{displayName}</Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

export default Breadcrumbs;
