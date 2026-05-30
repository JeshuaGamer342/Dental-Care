import { Link } from 'react-router-dom';

const Invisalign = () => {
  return (
    <div className="tratamiento-detail-page">
      <div className="page-header">
        <h1>Invisalign - Ortodoncia Invisible</h1>
        <p>La forma más moderna y discreta de conseguir una sonrisa perfecta</p>
      </div>

      <div className="tratamiento-detail-container">
        <section className="intro-section">
          <h2>¿Qué es Invisalign?</h2>
          <p>
            Invisalign es un sistema revolucionario de ortodoncia que utiliza alineadores transparentes 
            removibles para mover gradualmente tus dientes hacia la posición ideal. A diferencia de los 
            brackets tradicionales, Invisalign es prácticamente invisible y te permite comer y cepillarte 
            con normalidad.
          </p>
        </section>

        <section className="benefits-section">
          <h2>Ventajas de Invisalign</h2>
          <div className="benefits-grid">
            <div className="benefit-item">
              <h3>Invisible</h3>
              <p>Nadie notará que llevas ortodoncia. Los alineadores son transparentes y discretos.</p>
            </div>
            <div className="benefit-item">
              <h3>Removible</h3>
              <p>Puedes quitártelos para comer y cepillarte los dientes sin restricciones.</p>
            </div>
            <div className="benefit-item">
              <h3>Cómodo</h3>
              <p>Sin alambres ni brackets que puedan causar molestias o rozaduras.</p>
            </div>
            <div className="benefit-item">
              <h3>Rápido</h3>
              <p>Resultados visibles en menos tiempo que la ortodoncia tradicional.</p>
            </div>
          </div>
        </section>

        <section className="process-section">
          <h2>Proceso del Tratamiento</h2>
          <div className="process-steps">
            <div className="process-step">
              <div className="step-number">1</div>
              <h3>Consulta Inicial</h3>
              <p>Evaluamos tu caso y realizamos un escáner 3D de tu boca para diseñar tu plan de tratamiento personalizado.</p>
            </div>
            <div className="process-step">
              <div className="step-number">2</div>
              <h3>Diseño Digital</h3>
              <p>Creamos una simulación 3D que te muestra cómo se moverán tus dientes y el resultado final.</p>
            </div>
            <div className="process-step">
              <div className="step-number">3</div>
              <h3>Fabricación de Alineadores</h3>
              <p>Fabricamos tus alineadores personalizados usando tecnología de impresión 3D avanzada.</p>
            </div>
            <div className="process-step">
              <div className="step-number">4</div>
              <h3>Uso y Seguimiento</h3>
              <p>Cambias de alineador cada 1-2 semanas y asistes a revisiones periódicas para supervisar tu progreso.</p>
            </div>
          </div>
        </section>

        <section className="info-section">
          <h2>Información Importante</h2>
          <div className="info-grid">
            <div className="info-card">
              <h3>Duración del Tratamiento</h3>
              <p>Entre 6 y 18 meses dependiendo de la complejidad del caso</p>
            </div>
            <div className="info-card">
              <h3>Tiempo de Uso</h3>
              <p>22 horas al día (solo quitar para comer y cepillarse)</p>
            </div>
            <div className="info-card">
              <h3>Mantenimiento</h3>
              <p>Limpieza diaria con cepillo suave y agua tibia</p>
            </div>
            <div className="info-card">
              <h3>Edad Recomendada</h3>
              <p>Adolescentes y adultos con dentición permanente completa</p>
            </div>
          </div>
        </section>

        <section className="cta-section">
          <h2>¿Listo para tu sonrisa perfecta?</h2>
          <p>Agenda una consulta gratuita y descubre si Invisalign es para ti</p>
          <Link to="/contacto" className="btn-cta">PIDE TU CITA GRATIS</Link>
        </section>
      </div>
    </div>
  );
};

export default Invisalign;
