import { Link } from 'react-router-dom';

const Carillas = () => {
  return (
    <div className="tratamiento-detail-page">
      <div className="page-header">
        <h1>Carillas Dentales</h1>
        <p>Transforma tu sonrisa en solo 2 visitas</p>
      </div>

      <div className="tratamiento-detail-container">
        <section className="intro-section">
          <h2>¿Qué son las Carillas Dentales?</h2>
          <p>
            Las carillas dentales son láminas ultra finas de porcelana o composite que se adhieren 
            a la superficie frontal de los dientes para mejorar su aspecto estético. Son la solución 
            perfecta para corregir dientes manchados, desalineados, astillados o con espacios, 
            logrando una sonrisa perfecta y natural.
          </p>
        </section>

        <section className="benefits-section">
          <h2>Ventajas de las Carillas</h2>
          <div className="benefits-grid">
            <div className="benefit-item">
              <h3>Resultado Inmediato</h3>
              <p>Sonrisa transformada en solo 2 citas sin esperas.</p>
            </div>
            <div className="benefit-item">
              <h3>Personalización Total</h3>
              <p>Elegimos juntos el color, forma y tamaño ideal para ti.</p>
            </div>
            <div className="benefit-item">
              <h3>Resistentes</h3>
              <p>Material duradero que resiste manchas y el paso del tiempo.</p>
            </div>
            <div className="benefit-item">
              <h3>Mínimamente Invasivo</h3>
              <p>Desgaste dental mínimo, preservando tu estructura dental.</p>
            </div>
          </div>
        </section>

        <section className="process-section">
          <h2>Proceso de Colocación</h2>
          <div className="process-steps">
            <div className="process-step">
              <div className="step-number">1</div>
              <h3>Diseño de Sonrisa</h3>
              <p>Analizamos tu rostro y diseñamos digitalmente tu nueva sonrisa. Elegimos juntos el color y forma.</p>
            </div>
            <div className="process-step">
              <div className="step-number">2</div>
              <h3>Preparación Dental</h3>
              <p>Realizamos un tallado mínimo y preciso del esmalte dental (0.3-0.7mm) y tomamos impresiones digitales.</p>
            </div>
            <div className="process-step">
              <div className="step-number">3</div>
              <h3>Fabricación</h3>
              <p>Nuestro laboratorio especializado fabrica tus carillas personalizadas con porcelana de alta calidad.</p>
            </div>
            <div className="process-step">
              <div className="step-number">4</div>
              <h3>Colocación Final</h3>
              <p>Cementamos las carillas con adhesivos especiales de última generación y ajustamos tu mordida.</p>
            </div>
          </div>
        </section>

        <section className="types-section">
          <h2>Tipos de Carillas</h2>
          <div className="types-grid">
            <div className="type-card">
              <h3>Carillas de Porcelana</h3>
              <p>La opción más estética y duradera. Máxima resistencia a manchas y apariencia ultra natural. Duración: 10-15 años.</p>
            </div>
            <div className="type-card">
              <h3>Carillas de Composite</h3>
              <p>Opción más económica que se realiza en una sola sesión. Ideal para correcciones menores. Duración: 5-7 años.</p>
            </div>
          </div>
        </section>

        <section className="info-section">
          <h2>Información Importante</h2>
          <div className="info-grid">
            <div className="info-card">
              <h3>Número de Sesiones</h3>
              <p>2 visitas (porcelana) o 1 visita (composite)</p>
            </div>
            <div className="info-card">
              <h3>Duración</h3>
              <p>10-15 años con cuidados adecuados</p>
            </div>
            <div className="info-card">
              <h3>Candidatos Ideales</h3>
              <p>Dientes sanos con problemas estéticos leves a moderados</p>
            </div>
            <div className="info-card">
              <h3>Mantenimiento</h3>
              <p>Higiene normal + revisiones cada 6 meses</p>
            </div>
          </div>
        </section>

        <section className="indications-section">
          <h2>¿Cuándo están Indicadas?</h2>
          <div className="indications-list">
            <div className="indication-item">Dientes manchados o descoloridos resistentes al blanqueamiento</div>
            <div className="indication-item">Dientes con forma o tamaño irregular</div>
            <div className="indication-item">Espacios entre dientes (diastemas)</div>
            <div className="indication-item">Dientes ligeramente torcidos o desalineados</div>
            <div className="indication-item">Dientes astillados o desgastados</div>
            <div className="indication-item">Mejorar la armonía y simetría de la sonrisa</div>
          </div>
        </section>

        <section className="cta-section">
          <h2>¿Lista tu sonrisa de revista?</h2>
          <p>Agenda una consulta gratuita y te mostraremos cómo lucirá tu nueva sonrisa</p>
          <Link to="/contacto" className="btn-cta">VER MI NUEVA SONRISA</Link>
        </section>
      </div>
    </div>
  );
};

export default Carillas;
