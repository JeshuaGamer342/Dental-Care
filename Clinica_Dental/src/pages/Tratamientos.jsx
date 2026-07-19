import { Link } from 'react-router-dom';
import { TREATMENTS_CATALOG } from '../constants/treatments';

const Tratamientos = () => {
  const tratamientos = TREATMENTS_CATALOG;

  return (
    <div className="tratamientos-page">
      <div className="page-header">
        <h1>Nuestros Tratamientos</h1>
        <p>Soluciones dentales avanzadas con la última tecnología</p>
      </div>

      <div className="tratamientos-container">
        <div className="tratamientos-grid">
          {tratamientos.map((tratamiento) => (
            <Link
              key={tratamiento.id}
              to={`/tratamientos/${tratamiento.id}`}
              className="tratamiento-card"
            >
              <h3>{tratamiento.nombre}</h3>
              <p>{tratamiento.descripcion}</p>
            </Link>
          ))}
        </div>
      </div>

      <section className="tecnologia-section">
        <h2>Tecnología de Vanguardia</h2>
        <div className="tech-grid">
          <div className="tech-item">
            <h3>Inteligencia Artificial</h3>
            <p>Diagnósticos precisos asistidos por IA</p>
          </div>
          <div className="tech-item">
            <h3>Escáner 3D</h3>
            <p>Modelado digital de alta precisión</p>
          </div>
          <div className="tech-item">
            <h3>Diseño Digital</h3>
            <p>Planificación virtual de tratamientos</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Tratamientos;
