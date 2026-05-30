import { Link } from 'react-router-dom';

const Implantes = () => {
  return (
    <div className="tratamiento-detail-page">
      <div className="page-header">
        <h1>Implantes Dentales</h1>
        <p>Recupera tu sonrisa con la solución más duradera y natural</p>
      </div>

      <div className="tratamiento-detail-container">
        <section className="intro-section">
          <h2>¿Qué son los Implantes Dentales?</h2>
          <p>
            Los implantes dentales son raíces artificiales de titanio que se insertan en el hueso maxilar 
            para reemplazar dientes perdidos. Sobre estos implantes se colocan coronas que lucen y funcionan 
            exactamente como dientes naturales. Es la solución más avanzada y duradera para recuperar tu sonrisa.
          </p>
        </section>

        <section className="benefits-section">
          <h2>Ventajas de los Implantes</h2>
          <div className="benefits-grid">
            <div className="benefit-item">
              <h3>Durabilidad</h3>
              <p>Con los cuidados adecuados, pueden durar toda la vida.</p>
            </div>
            <div className="benefit-item">
              <h3>Aspecto Natural</h3>
              <p>Lucen y se sienten como tus propios dientes naturales.</p>
            </div>
            <div className="benefit-item">
              <h3>Preservan el Hueso</h3>
              <p>Previenen la pérdida ósea y mantienen la estructura facial.</p>
            </div>
            <div className="benefit-item">
              <h3>Funcionalidad Total</h3>
              <p>Come, habla y sonríe con total confianza y comodidad.</p>
            </div>
          </div>
        </section>

        <section className="process-section">
          <h2>Fases del Tratamiento</h2>
          <div className="process-steps">
            <div className="process-step">
              <div className="step-number">1</div>
              <h3>Evaluación y Planificación</h3>
              <p>Realizamos un TAC 3D y evaluamos la cantidad y calidad del hueso disponible para planificar el tratamiento.</p>
            </div>
            <div className="process-step">
              <div className="step-number">2</div>
              <h3>Colocación del Implante</h3>
              <p>Insertamos el implante de titanio en el hueso mediante una cirugía mínimamente invasiva con anestesia local.</p>
            </div>
            <div className="process-step">
              <div className="step-number">3</div>
              <h3>Osteointegración</h3>
              <p>Período de 3-6 meses donde el implante se fusiona con el hueso de forma natural.</p>
            </div>
            <div className="process-step">
              <div className="step-number">4</div>
              <h3>Colocación de Corona</h3>
              <p>Fabricamos y colocamos la corona definitiva sobre el implante, personalizada para tu sonrisa.</p>
            </div>
          </div>
        </section>

        <section className="info-section">
          <h2>Información del Tratamiento</h2>
          <div className="info-grid">
            <div className="info-card">
              <h3>Duración Total</h3>
              <p>3-6 meses (incluye tiempo de cicatrización)</p>
            </div>
            <div className="info-card">
              <h3>Tasa de Éxito</h3>
              <p>Superior al 95% con nuestros protocolos avanzados</p>
            </div>
            <div className="info-card">
              <h3>Material</h3>
              <p>Titanio biocompatible de grado médico</p>
            </div>
            <div className="info-card">
              <h3>Cuidados</h3>
              <p>Higiene similar a dientes naturales</p>
            </div>
          </div>
        </section>

        <section className="types-section">
          <h2>Tipos de Implantes que Ofrecemos</h2>
          <div className="types-grid">
            <div className="type-card">
              <h3>Implante Unitario</h3>
              <p>Para reemplazar un solo diente perdido sin afectar los dientes adyacentes.</p>
            </div>
            <div className="type-card">
              <h3>Puente sobre Implantes</h3>
              <p>Varios dientes contiguos soportados por implantes estratégicamente colocados.</p>
            </div>
            <div className="type-card">
              <h3>Prótesis Completa</h3>
              <p>Arcada completa fija sobre 4-6 implantes (All-on-4/All-on-6).</p>
            </div>
          </div>
        </section>

        <section className="cta-section">
          <h2>¿Quieres recuperar tu sonrisa?</h2>
          <p>Agenda una evaluación gratuita y descubre la mejor solución para ti</p>
          <Link to="/contacto" className="btn-cta">SOLICITAR EVALUACIÓN</Link>
        </section>
      </div>
    </div>
  );
};

export default Implantes;
