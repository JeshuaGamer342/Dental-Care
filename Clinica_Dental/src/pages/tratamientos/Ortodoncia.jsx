import { Link } from 'react-router-dom';

const Ortodoncia = () => {
  return (
    <div className="tratamiento-detail-page">
      <div className="page-header">
        <h1>Ortodoncia</h1>
        <p>Corrige la posición de tus dientes y mejora tu salud dental</p>
      </div>

      <div className="tratamiento-detail-container">
        <section className="intro-section">
          <h2>¿Qué es la Ortodoncia?</h2>
          <p>
            La ortodoncia es la especialidad dental que se encarga de corregir las malposiciones 
            dentales y los problemas de mordida. Mediante diferentes tipos de aparatos, movemos 
            gradualmente los dientes hacia su posición ideal, mejorando tanto la estética como la 
            función masticatoria y la salud bucal en general.
          </p>
        </section>

        <section className="benefits-section">
          <h2>Beneficios de la Ortodoncia</h2>
          <div className="benefits-grid">
            <div className="benefit-item">
              <h3>Sonrisa Perfecta</h3>
              <p>Mejora significativa en la estética facial y dental.</p>
            </div>
            <div className="benefit-item">
              <h3>Mejor Higiene</h3>
              <p>Dientes alineados son más fáciles de limpiar, previniendo caries y enfermedades.</p>
            </div>
            <div className="benefit-item">
              <h3>Masticación Eficiente</h3>
              <p>Mejora la función masticatoria y previene problemas digestivos.</p>
            </div>
            <div className="benefit-item">
              <h3>Salud a Largo Plazo</h3>
              <p>Previene desgaste dental irregular y problemas en la articulación.</p>
            </div>
          </div>
        </section>

        <section className="types-section">
          <h2>Tipos de Ortodoncia</h2>
          <div className="types-grid">
            <div className="type-card">
              <h3>Brackets Metálicos</h3>
              <p>
                La opción tradicional y más económica. Brackets de acero inoxidable altamente efectivos 
                para todo tipo de casos.
              </p>
              <ul>
                <li>✓ Mayor resistencia</li>
                <li>✓ Más económicos</li>
                <li>✓ Efectivos en casos complejos</li>
              </ul>
            </div>
            <div className="type-card">
              <h3>Brackets Estéticos</h3>
              <p>
                Brackets de cerámica o zafiro del color de tus dientes, mucho más discretos que 
                los metálicos.
              </p>
              <ul>
                <li>✓ Menos visibles</li>
                <li>✓ No se tiñen</li>
                <li>✓ Misma efectividad</li>
              </ul>
            </div>
            <div className="type-card featured">
              <span className="badge-recommended">Recomendado</span>
              <h3>Invisalign</h3>
              <p>
                Alineadores transparentes removibles, prácticamente invisibles. La opción más 
                estética y cómoda.
              </p>
              <ul>
                <li>✓ 100% invisible</li>
                <li>✓ Removible</li>
                <li>✓ Sin restricciones alimentarias</li>
              </ul>
            </div>
            <div className="type-card">
              <h3>Ortodoncia Lingual</h3>
              <p>
                Brackets colocados en la cara interna de los dientes, totalmente invisibles desde afuera.
              </p>
              <ul>
                <li>✓ 100% ocultos</li>
                <li>✓ Máxima estética</li>
                <li>✓ Para casos específicos</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="process-section">
          <h2>Proceso del Tratamiento</h2>
          <div className="process-steps">
            <div className="process-step">
              <div className="step-number">1</div>
              <h3>Estudio Ortodóntico</h3>
              <p>Realizamos radiografías, fotografías y modelos digitales para analizar tu caso y diseñar el plan de tratamiento.</p>
            </div>
            <div className="process-step">
              <div className="step-number">2</div>
              <h3>Colocación de Aparatos</h3>
              <p>Instalamos los brackets o entregamos tus primeros alineadores según el tipo de ortodoncia elegido.</p>
            </div>
            <div className="process-step">
              <div className="step-number">3</div>
              <h3>Ajustes Periódicos</h3>
              <p>Visitas cada 4-6 semanas para ajustar los aparatos y controlar el progreso del movimiento dental.</p>
            </div>
            <div className="process-step">
              <div className="step-number">4</div>
              <h3>Retención</h3>
              <p>Fase final con retenedores para mantener los resultados obtenidos de forma permanente.</p>
            </div>
          </div>
        </section>

        <section className="info-section">
          <h2>Información del Tratamiento</h2>
          <div className="info-grid">
            <div className="info-card">
              <h3>Duración</h3>
              <p>12-24 meses según complejidad del caso</p>
            </div>
            <div className="info-card">
              <h3>Visitas</h3>
              <p>Control cada 4-6 semanas</p>
            </div>
            <div className="info-card">
              <h3>Edad</h3>
              <p>Niños, adolescentes y adultos (sin límite de edad)</p>
            </div>
            <div className="info-card">
              <h3>Resultados</h3>
              <p>Permanentes con uso de retenedores</p>
            </div>
          </div>
        </section>

        <section className="indications-section">
          <h2>¿Cuándo es Necesaria?</h2>
          <div className="indications-list">
            <div className="indication-item">Dientes apiñados o montados</div>
            <div className="indication-item">Espacios entre dientes</div>
            <div className="indication-item">Mordida cruzada, abierta o profunda</div>
            <div className="indication-item">Problemas de articulación temporomandibular</div>
            <div className="indication-item">Dientes que protruyen o están hacia adentro</div>
            <div className="indication-item">Mejora estética de la sonrisa</div>
          </div>
        </section>

        <section className="cta-section">
          <h2>¿Listo para tu sonrisa perfecta?</h2>
          <p>Agenda una evaluación ortodóntica gratuita y descubre cuál es la mejor opción para ti</p>
          <Link to="/contacto" className="btn-cta">AGENDAR EVALUACIÓN</Link>
        </section>
      </div>
    </div>
  );
};

export default Ortodoncia;
