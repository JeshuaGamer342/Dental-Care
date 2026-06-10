import { Link } from 'react-router-dom';

const CirugiaOral = () => {
  return (
    <div className="tratamiento-detail-page">
      <div className="page-header">
        <h1>Cirugía Oral</h1>
        <p>Procedimientos quirúrgicos avanzados con técnicas mínimamente invasivas</p>
      </div>

      <div className="tratamiento-detail-container">
        <section className="intro-section">
          <h2>¿Qué es la Cirugía Oral?</h2>
          <p>
            La cirugía oral comprende todos los procedimientos quirúrgicos que se realizan en la boca, 
            dientes, encías y estructuras maxilofaciales. Utilizamos técnicas mínimamente invasivas y 
            tecnología de última generación para garantizar procedimientos seguros, rápidos y con 
            recuperación acelerada.
          </p>
        </section>

        <section className="types-section">
          <h2>Tipos de Cirugías que Realizamos</h2>
          <div className="types-grid">
            <div className="type-card">
              <h3>Extracción de Muelas del Juicio</h3>
              <p>
                Retiramos cordales impactados o problemáticos mediante cirugía ambulatoria con sedación 
                consciente para tu máxima comodidad.
              </p>
              <ul>
                <li>✓ Con sedación disponible</li>
                <li>✓ Técnica mínimamente invasiva</li>
                <li>✓ Recuperación rápida</li>
              </ul>
            </div>
            <div className="type-card">
              <h3>Extracciones Complejas</h3>
              <p>
                Extracción de dientes fracturados, con raíces curvas o dientes retenidos que requieren 
                técnica quirúrgica especializada.
              </p>
              <ul>
                <li>✓ Cirugía precisa</li>
                <li>✓ Mínimo trauma tisular</li>
                <li>✓ Anestesia local efectiva</li>
              </ul>
            </div>
            <div className="type-card">
              <h3>Injertos de Hueso</h3>
              <p>
                Regeneración ósea para preparar la zona antes de colocar implantes o recuperar hueso 
                perdido por enfermedad periodontal.
              </p>
              <ul>
                <li>✓ Biomateriales de calidad</li>
                <li>✓ Alta tasa de éxito</li>
                <li>✓ Preparación para implantes</li>
              </ul>
            </div>
            <div className="type-card">
              <h3>Frenectomía</h3>
              <p>
                Corrección quirúrgica del frenillo labial o lingual que causa diastemas o problemas 
                en el habla.
              </p>
              <ul>
                <li>✓ Procedimiento rápido</li>
                <li>✓ Láser disponible</li>
                <li>✓ Sin suturas en muchos casos</li>
              </ul>
            </div>
            <div className="type-card">
              <h3>Regularización de Reborde</h3>
              <p>
                Preparación del hueso para prótesis, eliminando irregularidades y creando una base 
                óptima para dentaduras.
              </p>
              <ul>
                <li>✓ Mejora ajuste de prótesis</li>
                <li>✓ Mayor comodidad</li>
                <li>✓ Previene úlceras</li>
              </ul>
            </div>
            <div className="type-card">
              <h3>Biopsia Oral</h3>
              <p>
                Toma de muestras de tejido para análisis patológico y diagnóstico de lesiones orales.
              </p>
              <ul>
                <li>✓ Diagnóstico preciso</li>
                <li>✓ Detección temprana</li>
                <li>✓ Procedimiento ambulatorio</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="benefits-section">
          <h2>Nuestras Ventajas en Cirugía Oral</h2>
          <div className="benefits-grid">
            <div className="benefit-item">
              <h3>Sedación Consciente</h3>
              <p>Opción de sedación para cirugías complejas, máxima comodidad sin miedo.</p>
            </div>
            <div className="benefit-item">
              <h3>Tecnología Avanzada</h3>
              <p>Cirugía guiada por computadora, láser dental y equipos de última generación.</p>
            </div>
            <div className="benefit-item">
              <h3>Recuperación Rápida</h3>
              <p>Técnicas mínimamente invasivas que aceleran la cicatrización.</p>
            </div>
            <div className="benefit-item">
              <h3>Cirujanos Expertos</h3>
              <p>Especialistas certificados con años de experiencia en cirugía oral.</p>
            </div>
          </div>
        </section>

        <section className="process-section">
          <h2>Proceso de la Cirugía</h2>
          <div className="process-steps">
            <div className="process-step">
              <div className="step-number">1</div>
              <h3>Evaluación y Diagnóstico</h3>
              <p>Examen clínico completo con radiografías 3D (TAC) para planificar la cirugía con precisión.</p>
            </div>
            <div className="process-step">
              <div className="step-number">2</div>
              <h3>Preparación</h3>
              <p>Te explicamos el procedimiento, opciones de anestesia/sedación y cuidados post-operatorios.</p>
            </div>
            <div className="process-step">
              <div className="step-number">3</div>
              <h3>Cirugía</h3>
              <p>Realizamos el procedimiento con técnicas avanzadas, priorizando tu comodidad y seguridad.</p>
            </div>
            <div className="process-step">
              <div className="step-number">4</div>
              <h3>Seguimiento</h3>
              <p>Control post-operatorio para asegurar una correcta cicatrización y resolver cualquier duda.</p>
            </div>
          </div>
        </section>

        <section className="info-section">
          <h2>Información General</h2>
          <div className="info-grid">
            <div className="info-card">
              <h3>Duración</h3>
              <p>30-90 minutos según complejidad</p>
            </div>
            <div className="info-card">
              <h3>Anestesia</h3>
              <p>Local + Sedación (opcional)</p>
            </div>
            <div className="info-card">
              <h3>Recuperación</h3>
              <p>3-7 días para cirugías simples</p>
            </div>
            <div className="info-card">
              <h3>Ambiente</h3>
              <p>Quirófano ambulatorio equipado</p>
            </div>
          </div>
        </section>

        <section className="care-section">
          <h2>Cuidados Post-Operatorios</h2>
          <div className="care-grid">
            <div className="care-item">
              <h3>Primeras 24 Horas</h3>
              <p>Aplicar frío externo, dieta blanda y fría, reposo relativo. Tomar medicación prescrita.</p>
            </div>
            <div className="care-item">
              <h3>Higiene</h3>
              <p>No enjuagar las primeras 24h. Después, enjuagues suaves con agua tibia y sal.</p>
            </div>
            <div className="care-item">
              <h3>Alimentación</h3>
              <p>Dieta blanda por 3-5 días. Evita alimentos calientes, duros o picantes.</p>
            </div>
            <div className="care-item">
              <h3>Evitar</h3>
              <p>No fumar, no alcohol, no ejercicio intenso por una semana. No usar popote.</p>
            </div>
          </div>
        </section>

        <section className="faq-section">
          <h2>Preguntas Frecuentes</h2>
          <div className="faq-list">
            <div className="faq-item">
              <h3>¿Duele una cirugía oral?</h3>
              <p>Durante el procedimiento no sentirás dolor gracias a la anestesia. Después puede haber molestias que se controlan con analgésicos.</p>
            </div>
            <div className="faq-item">
              <h3>¿Cuándo debo extraer las muelas del juicio?</h3>
              <p>Cuando causan dolor, infecciones, están impactadas, dañan dientes vecinos o por recomendación ortodóntica.</p>
            </div>
            <div className="faq-item">
              <h3>¿Puedo trabajar al día siguiente?</h3>
              <p>Depende del tipo de cirugía. Extracciones simples permiten volver al día siguiente; cirugías complejas requieren 2-3 días de reposo.</p>
            </div>
            <div className="faq-item">
              <h3>¿La sedación es segura?</h3>
              <p>Sí, es muy segura cuando la administra un profesional capacitado. Te monitoreamos constantemente durante todo el procedimiento.</p>
            </div>
          </div>
        </section>

        <section className="cta-section">
          <h2>¿Necesitas una Cirugía Oral?</h2>
          <p>Agenda una consulta con nuestros cirujanos especializados</p>
          <Link to="/contacto" className="btn-cta">AGENDAR CONSULTA</Link>
        </section>
      </div>
    </div>
  );
};

export default CirugiaOral;
