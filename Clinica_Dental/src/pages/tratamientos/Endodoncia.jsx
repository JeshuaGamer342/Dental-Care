import { Link } from 'react-router-dom';

const Endodoncia = () => {
  return (
    <div className="tratamiento-detail-page">
      <div className="page-header">
        <h1>Endodoncia</h1>
        <p>Salva tu diente natural con tratamiento de conductos</p>
      </div>

      <div className="tratamiento-detail-container">
        <section className="intro-section">
          <h2>¿Qué es la Endodoncia?</h2>
          <p>
            La endodoncia, comúnmente conocida como "tratamiento de conductos" o "matar el nervio", 
            es un procedimiento que elimina el tejido pulpar infectado o dañado del interior del diente. 
            Este tratamiento permite salvar dientes que de otra manera tendrían que ser extraídos, 
            preservando tu dentadura natural.
          </p>
        </section>

        <section className="benefits-section">
          <h2>Ventajas de la Endodoncia</h2>
          <div className="benefits-grid">
            <div className="benefit-item">
              <h3>Salva el Diente</h3>
              <p>Evita la extracción y conserva tu diente natural de por vida.</p>
            </div>
            <div className="benefit-item">
              <h3>Sin Dolor</h3>
              <p>Procedimiento con anestesia local, completamente indoloro.</p>
            </div>
            <div className="benefit-item">
              <h3>Más Económico</h3>
              <p>Más accesible que extraer y colocar un implante.</p>
            </div>
            <div className="benefit-item">
              <h3>Alivio Inmediato</h3>
              <p>Elimina el dolor causado por la infección del nervio.</p>
            </div>
          </div>
        </section>

        <section className="process-section">
          <h2>Proceso del Tratamiento</h2>
          <div className="process-steps">
            <div className="process-step">
              <div className="step-number">1</div>
              <h3>Diagnóstico</h3>
              <p>Realizamos radiografías para evaluar el estado de la pulpa y las raíces del diente afectado.</p>
            </div>
            <div className="process-step">
              <div className="step-number">2</div>
              <h3>Anestesia y Acceso</h3>
              <p>Aplicamos anestesia local y creamos una pequeña apertura en el diente para acceder a los conductos.</p>
            </div>
            <div className="process-step">
              <div className="step-number">3</div>
              <h3>Limpieza de Conductos</h3>
              <p>Eliminamos el tejido pulpar infectado y limpiamos los conductos con instrumentos especializados.</p>
            </div>
            <div className="process-step">
              <div className="step-number">4</div>
              <h3>Sellado y Restauración</h3>
              <p>Rellenamos los conductos con material biocompatible y restauramos el diente con una corona.</p>
            </div>
          </div>
        </section>

        <section className="indications-section">
          <h2>¿Cuándo es Necesaria una Endodoncia?</h2>
          <div className="indications-list">
            <div className="indication-item">Caries profunda que llega al nervio</div>
            <div className="indication-item">Dolor intenso y persistente al masticar</div>
            <div className="indication-item">Sensibilidad extrema al frío o calor</div>
            <div className="indication-item">Inflamación o absceso en la encía</div>
            <div className="indication-item">Traumatismo o fractura dental</div>
            <div className="indication-item">Decoloración oscura del diente</div>
            <div className="indication-item">Necesidad de colocar una corona</div>
          </div>
        </section>

        <section className="info-section">
          <h2>Información del Tratamiento</h2>
          <div className="info-grid">
            <div className="info-card">
              <h3>Duración</h3>
              <p>1-2 sesiones de 60-90 minutos</p>
            </div>
            <div className="info-card">
              <h3>Anestesia</h3>
              <p>Local - Procedimiento indoloro</p>
            </div>
            <div className="info-card">
              <h3>Tasa de Éxito</h3>
              <p>95% con técnicas modernas</p>
            </div>
            <div className="info-card">
              <h3>Recuperación</h3>
              <p>Inmediata - vida normal al día siguiente</p>
            </div>
          </div>
        </section>

        <section className="care-section">
          <h2>Cuidados Post-Tratamiento</h2>
          <div className="care-grid">
            <div className="care-item">
              <h3>Primeras 24 horas</h3>
              <p>Evita masticar con el diente tratado hasta que se coloque la restauración definitiva.</p>
            </div>
            <div className="care-item">
              <h3>Higiene</h3>
              <p>Mantén tu higiene dental normal, cepillando suavemente la zona tratada.</p>
            </div>
            <div className="care-item">
              <h3>Corona Dental</h3>
              <p>Es importante colocar una corona para proteger el diente y evitar fracturas futuras.</p>
            </div>
          </div>
        </section>

        <section className="faq-section">
          <h2>Preguntas Frecuentes</h2>
          <div className="faq-list">
            <div className="faq-item">
              <h3>¿Duele una endodoncia?</h3>
              <p>No. El tratamiento se realiza con anestesia local y es indoloro. De hecho, alivia el dolor causado por la infección.</p>
            </div>
            <div className="faq-item">
              <h3>¿Cuánto dura un diente con endodoncia?</h3>
              <p>Con los cuidados adecuados y una buena restauración (corona), puede durar toda la vida.</p>
            </div>
            <div className="faq-item">
              <h3>¿Puedo comer después del tratamiento?</h3>
              <p>Espera a que pase el efecto de la anestesia. Evita masticar con ese diente hasta la restauración definitiva.</p>
            </div>
          </div>
        </section>

        <section className="cta-section">
          <h2>¿Dolor de muelas? No esperes más</h2>
          <p>Agenda una cita de urgencia y salva tu diente natural</p>
          <Link to="/contacto" className="btn-cta">AGENDAR URGENCIA</Link>
        </section>
      </div>
    </div>
  );
};

export default Endodoncia;
