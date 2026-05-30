import { Link } from 'react-router-dom';

const Periodoncia = () => {
  return (
    <div className="tratamiento-detail-page">
      <div className="page-header">
        <h1>Periodoncia</h1>
        <p>Cuida tus encías y previene enfermedades periodontales</p>
      </div>

      <div className="tratamiento-detail-container">
        <section className="intro-section">
          <h2>¿Qué es la Periodoncia?</h2>
          <p>
            La periodoncia es la especialidad dental que se encarga de prevenir, diagnosticar y tratar 
            las enfermedades de las encías y el hueso que soporta los dientes. Las encías sanas son 
            fundamentales para mantener tus dientes en su lugar y prevenir su pérdida. Un tratamiento 
            periodontal a tiempo puede salvar tus dientes y mejorar tu salud general.
          </p>
        </section>

        <section className="benefits-section">
          <h2>Beneficios del Tratamiento Periodontal</h2>
          <div className="benefits-grid">
            <div className="benefit-item">
              <h3>Previene Pérdida Dental</h3>
              <p>Evita que tus dientes se aflojen y caigan por enfermedad de las encías.</p>
            </div>
            <div className="benefit-item">
              <h3>Mejora Salud General</h3>
              <p>Las encías sanas reducen el riesgo de enfermedades cardíacas y diabetes.</p>
            </div>
            <div className="benefit-item">
              <h3>Elimina Mal Aliento</h3>
              <p>Trata la causa principal de la halitosis crónica.</p>
            </div>
            <div className="benefit-item">
              <h3>Encías Saludables</h3>
              <p>Recupera el color rosado y firmeza de tus encías.</p>
            </div>
          </div>
        </section>

        <section className="types-section">
          <h2>Tipos de Tratamientos Periodontales</h2>
          <div className="types-grid">
            <div className="type-card">
              <h3>Limpieza Profunda (Curetaje)</h3>
              <p>
                Eliminación de sarro y bacterias acumuladas debajo de la línea de las encías mediante 
                raspado y alisado radicular.
              </p>
              <ul>
                <li>✓ Trata gingivitis y periodontitis leve</li>
                <li>✓ Con anestesia local</li>
                <li>✓ Resultados visibles en 2-3 semanas</li>
              </ul>
            </div>
            <div className="type-card">
              <h3>Cirugía Periodontal</h3>
              <p>
                Para casos avanzados donde es necesario acceder quirúrgicamente a las raíces y 
                regenerar el hueso perdido.
              </p>
              <ul>
                <li>✓ Periodontitis avanzada</li>
                <li>✓ Regeneración ósea</li>
                <li>✓ Técnicas mínimamente invasivas</li>
              </ul>
            </div>
            <div className="type-card">
              <h3>Injertos de Encía</h3>
              <p>
                Procedimiento para cubrir raíces expuestas y aumentar el grosor de encía en zonas 
                con retracción gingival.
              </p>
              <ul>
                <li>✓ Trata recesión gingival</li>
                <li>✓ Mejora estética</li>
                <li>✓ Reduce sensibilidad dental</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="process-section">
          <h2>Proceso del Tratamiento</h2>
          <div className="process-steps">
            <div className="process-step">
              <div className="step-number">1</div>
              <h3>Evaluación Periodontal</h3>
              <p>Medimos la profundidad de las bolsas periodontales y evaluamos el estado de tus encías y hueso.</p>
            </div>
            <div className="process-step">
              <div className="step-number">2</div>
              <h3>Plan de Tratamiento</h3>
              <p>Diseñamos un plan personalizado según la severidad de la enfermedad periodontal.</p>
            </div>
            <div className="process-step">
              <div className="step-number">3</div>
              <h3>Tratamiento Activo</h3>
              <p>Realizamos limpiezas profundas o cirugía según sea necesario para eliminar la infección.</p>
            </div>
            <div className="process-step">
              <div className="step-number">4</div>
              <h3>Mantenimiento</h3>
              <p>Controles periódicos cada 3-6 meses para prevenir recaídas y mantener encías sanas.</p>
            </div>
          </div>
        </section>

        <section className="indications-section">
          <h2>Señales de Alerta - ¿Necesitas Tratamiento?</h2>
          <div className="indications-list">
            <div className="indication-item">Encías que sangran al cepillarse o espontáneamente</div>
            <div className="indication-item">Encías rojas, inflamadas o sensibles</div>
            <div className="indication-item">Mal aliento persistente</div>
            <div className="indication-item">Dientes flojos o que se mueven</div>
            <div className="indication-item">Encías que se retraen (dientes más largos)</div>
            <div className="indication-item">Pus entre dientes y encías</div>
            <div className="indication-item">Cambios en tu mordida</div>
            <div className="indication-item">Espacios nuevos entre los dientes</div>
          </div>
        </section>

        <section className="info-section">
          <h2>Información del Tratamiento</h2>
          <div className="info-grid">
            <div className="info-card">
              <h3>Duración</h3>
              <p>1-4 sesiones según severidad</p>
            </div>
            <div className="info-card">
              <h3>Anestesia</h3>
              <p>Local para tu comodidad</p>
            </div>
            <div className="info-card">
              <h3>Recuperación</h3>
              <p>2-3 semanas para notar mejora</p>
            </div>
            <div className="info-card">
              <h3>Mantenimiento</h3>
              <p>Controles cada 3-6 meses</p>
            </div>
          </div>
        </section>

        <section className="care-section">
          <h2>Prevención - Cómo Cuidar tus Encías</h2>
          <div className="care-grid">
            <div className="care-item">
              <h3>Higiene Diaria</h3>
              <p>Cepilla 3 veces al día, usa hilo dental y enjuague bucal antiséptico diariamente.</p>
            </div>
            <div className="care-item">
              <h3>Visitas Regulares</h3>
              <p>Acude al dentista cada 6 meses para limpiezas profesionales y revisiones.</p>
            </div>
            <div className="care-item">
              <h3>Hábitos Saludables</h3>
              <p>No fumes, lleva una dieta equilibrada y controla el estrés.</p>
            </div>
          </div>
        </section>

        <section className="faq-section">
          <h2>Preguntas Frecuentes</h2>
          <div className="faq-list">
            <div className="faq-item">
              <h3>¿Es normal que sangren las encías?</h3>
              <p>No. El sangrado de encías es una señal de inflamación e infección (gingivitis). Debes consultar a un periodoncista.</p>
            </div>
            <div className="faq-item">
              <h3>¿La enfermedad periodontal tiene cura?</h3>
              <p>Sí, en sus etapas iniciales (gingivitis) es reversible. La periodontitis avanzada se controla pero requiere mantenimiento de por vida.</p>
            </div>
            <div className="faq-item">
              <h3>¿Duele el tratamiento?</h3>
              <p>Se realiza con anestesia local, por lo que no sentirás dolor durante el procedimiento. Puede haber molestias leves después.</p>
            </div>
          </div>
        </section>

        <section className="cta-section">
          <h2>¿Sangran tus encías?</h2>
          <p>No lo ignores. Agenda una evaluación periodontal gratuita</p>
          <Link to="/contacto" className="btn-cta">EVALUAR MIS ENCÍAS</Link>
        </section>
      </div>
    </div>
  );
};

export default Periodoncia;
