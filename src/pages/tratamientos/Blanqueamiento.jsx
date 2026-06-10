import { Link } from 'react-router-dom';

const Blanqueamiento = () => {
  return (
    <div className="tratamiento-detail-page">
      <div className="page-header">
        <h1>Blanqueamiento Dental</h1>
        <p>Dientes hasta 8 tonos más blancos en una sola sesión</p>
      </div>

      <div className="tratamiento-detail-container">
        <section className="intro-section">
          <h2>¿Qué es el Blanqueamiento Dental?</h2>
          <p>
            El blanqueamiento dental es un tratamiento estético que elimina manchas y decoloraciones 
            del esmalte dental, devolviéndole su blanco natural o incluso mejorándolo. Utilizamos 
            tecnología LED y geles de última generación para conseguir resultados espectaculares 
            de forma segura y sin dolor.
          </p>
        </section>

        <section className="benefits-section">
          <h2>Ventajas del Blanqueamiento</h2>
          <div className="benefits-grid">
            <div className="benefit-item">
              <h3>Resultados Rápidos</h3>
              <p>Dientes visiblemente más blancos en solo 60 minutos.</p>
            </div>
            <div className="benefit-item">
              <h3>Tecnología Avanzada</h3>
              <p>Sistema LED profesional que acelera y potencia el proceso.</p>
            </div>
            <div className="benefit-item">
              <h3>Seguro y Probado</h3>
              <p>Procedimiento clínicamente probado que no daña el esmalte.</p>
            </div>
            <div className="benefit-item">
              <h3>Sonrisa Radiante</h3>
              <p>Mejora significativa en el aspecto y confianza en tu sonrisa.</p>
            </div>
          </div>
        </section>

        <section className="types-section">
          <h2>Tipos de Blanqueamiento</h2>
          <div className="types-grid">
            <div className="type-card featured">
              <span className="badge-recommended">Más Popular</span>
              <h3>Blanqueamiento LED en Clínica</h3>
              <p>
                El método más rápido y efectivo. Aplicamos gel de peróxido de hidrógeno activado 
                con luz LED en 3 sesiones de 20 minutos. Resultados inmediatos hasta 8 tonos más blancos.
              </p>
              <ul>
                <li>✓ Duración: 1 hora</li>
                <li>✓ Resultados: Inmediatos</li>
                <li>✓ Duración: 1-2 años</li>
              </ul>
            </div>
            <div className="type-card">
              <h3>Blanqueamiento Ambulatorio</h3>
              <p>
                Tratamiento en casa con férulas personalizadas y gel profesional. Aplicas el gel 
                en casa siguiendo nuestras indicaciones durante 2 semanas.
              </p>
              <ul>
                <li>✓ Duración: 14 días</li>
                <li>✓ Resultados: Progresivos</li>
                <li>✓ Más económico</li>
              </ul>
            </div>
            <div className="type-card">
              <h3>Blanqueamiento Combinado</h3>
              <p>
                Sesión LED en clínica + kit ambulatorio para mantenimiento. La opción más completa 
                que combina rapidez con resultados duraderos.
              </p>
              <ul>
                <li>✓ Mejor resultado</li>
                <li>✓ Mayor duración</li>
                <li>✓ Incluye mantenimiento</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="process-section">
          <h2>Proceso del Blanqueamiento LED</h2>
          <div className="process-steps">
            <div className="process-step">
              <div className="step-number">1</div>
              <h3>Limpieza Previa</h3>
              <p>Realizamos una limpieza dental profesional para eliminar sarro y placa, optimizando los resultados.</p>
            </div>
            <div className="process-step">
              <div className="step-number">2</div>
              <h3>Protección de Encías</h3>
              <p>Aplicamos una barrera protectora en encías y labios para evitar sensibilidad.</p>
            </div>
            <div className="process-step">
              <div className="step-number">3</div>
              <h3>Aplicación del Gel</h3>
              <p>Aplicamos gel blanqueador profesional y activamos con luz LED durante 20 minutos (3 ciclos).</p>
            </div>
            <div className="process-step">
              <div className="step-number">4</div>
              <h3>Finalización</h3>
              <p>Retiramos el gel, aplicamos gel desensibilizante y ¡listo! Sonrisa más blanca al instante.</p>
            </div>
          </div>
        </section>

        <section className="info-section">
          <h2>Información del Tratamiento</h2>
          <div className="info-grid">
            <div className="info-card">
              <h3>Duración de Sesión</h3>
              <p>60 minutos (blanqueamiento LED)</p>
            </div>
            <div className="info-card">
              <h3>Resultados</h3>
              <p>Hasta 8 tonos más blancos</p>
            </div>
            <div className="info-card">
              <h3>Duración del Efecto</h3>
              <p>1-2 años con buenos hábitos</p>
            </div>
            <div className="info-card">
              <h3>Sensibilidad</h3>
              <p>Mínima y temporal (24-48h)</p>
            </div>
          </div>
        </section>

        <section className="care-section">
          <h2>Cuidados Post-Blanqueamiento</h2>
          <div className="care-grid">
            <div className="care-item">
              <h3>Primeras 48 horas</h3>
              <p>Evita alimentos y bebidas que manchan: café, té, vino tinto, salsa de tomate, etc.</p>
            </div>
            <div className="care-item">
              <h3>Higiene</h3>
              <p>Cepilla después de cada comida y usa pasta dental para dientes sensibles si es necesario.</p>
            </div>
            <div className="care-item">
              <h3>Mantenimiento</h3>
              <p>Usa pajita para bebidas oscuras y considera retoques cada 12-18 meses.</p>
            </div>
          </div>
        </section>

        <section className="faq-section">
          <h2>Preguntas Frecuentes</h2>
          <div className="faq-list">
            <div className="faq-item">
              <h3>¿Es seguro para el esmalte?</h3>
              <p>Sí, completamente. Utilizamos concentraciones profesionales seguras que no dañan el esmalte dental.</p>
            </div>
            <div className="faq-item">
              <h3>¿Duele o causa sensibilidad?</h3>
              <p>El procedimiento no duele. Algunos pacientes experimentan sensibilidad leve y temporal que desaparece en 24-48 horas.</p>
            </div>
            <div className="faq-item">
              <h3>¿Cuánto dura el resultado?</h3>
              <p>Entre 1-2 años con buenos hábitos de higiene y evitando consumo excesivo de alimentos que manchan.</p>
            </div>
          </div>
        </section>

        <section className="cta-section">
          <h2>¿Quieres una sonrisa más brillante?</h2>
          <p>Agenda tu blanqueamiento dental profesional hoy mismo</p>
          <Link to="/contacto" className="btn-cta">RESERVAR BLANQUEAMIENTO</Link>
        </section>
      </div>
    </div>
  );
};

export default Blanqueamiento;
