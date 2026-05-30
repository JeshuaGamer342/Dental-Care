import '../../styles/pages.css';
import { Link } from 'react-router-dom';

const OdontologiaGeneral = () => {
  return (
    <div className="tratamiento-detail-page">
      {/* Hero Section */}
      <section className="tratamiento-hero">
        <div className="tratamiento-hero-content">
          <h1>Odontología General</h1>
          <p className="tratamiento-subtitle">
            Cuidado integral de tu salud dental con tratamientos preventivos y restauradores
          </p>
        </div>
      </section>

      {/* Intro Section */}
      <section className="intro-section">
        <div className="container">
          <h2>¿Qué es la Odontología General?</h2>
          <p>
            La odontología general es la base de una salud bucal óptima. En DentalCare, ofrecemos
            un enfoque integral que incluye desde prevención y diagnóstico hasta tratamientos
            restauradores y estéticos básicos. Nuestro objetivo es mantener tu boca sana,
            funcional y estética a lo largo de toda tu vida.
          </p>
          <p>
            Utilizamos tecnología de vanguardia como escáner 3D, diagnóstico digital y sistemas
            CAD/CAM para ofrecer tratamientos precisos, rápidos y cómodos. Cada paciente recibe
            un plan de tratamiento personalizado basado en sus necesidades específicas.
          </p>
        </div>
      </section>

      {/* Beneficios */}
      <section className="benefits-section">
        <div className="container">
          <h2>Beneficios de la Odontología Preventiva</h2>
          <div className="benefits-grid">
            <div className="benefit-card">
              <h3>Prevención de Enfermedades</h3>
              <p>Detectamos y prevenimos caries, enfermedad periodontal y otros problemas antes de que se agraven</p>
            </div>
            <div className="benefit-card">
              <h3>Ahorro Económico</h3>
              <p>Los tratamientos preventivos son más económicos que los procedimientos restauradores complejos</p>
            </div>
            <div className="benefit-card">
              <h3>Salud Integral</h3>
              <p>La salud bucal está directamente relacionada con tu salud general y bienestar</p>
            </div>
            <div className="benefit-card">
              <h3>Menos Tiempo en Consulta</h3>
              <p>Las revisiones periódicas evitan tratamientos largos y complicados en el futuro</p>
            </div>
          </div>
        </div>
      </section>

      {/* Servicios que ofrecemos */}
      <section className="types-section">
        <div className="container">
          <h2>Servicios de Odontología General</h2>
          <div className="types-grid">
            <div className="type-card">
              <h3>Revisión y Diagnóstico</h3>
              <ul>
                <li><strong>Examen dental completo:</strong> Evaluación exhaustiva de dientes, encías y tejidos bucales</li>
                <li><strong>Radiografías digitales:</strong> Diagnóstico preciso con mínima radiación</li>
                <li><strong>Escáner 3D:</strong> Tecnología avanzada para planificación de tratamientos</li>
                <li><strong>Detección de cáncer oral:</strong> Screening preventivo en cada revisión</li>
                <li><strong>Análisis de oclusión:</strong> Estudio de mordida y articulación</li>
              </ul>
            </div>

            <div className="type-card">
              <h3>Limpieza y Prevención</h3>
              <ul>
                <li><strong>Profilaxis dental:</strong> Limpieza profesional profunda con ultrasonido</li>
                <li><strong>Eliminación de sarro:</strong> Remoción de placa calcificada</li>
                <li><strong>Pulido dental:</strong> Superficie lisa que dificulta la acumulación de placa</li>
                <li><strong>Aplicación de flúor:</strong> Fortalecimiento del esmalte dental</li>
                <li><strong>Selladores:</strong> Protección de surcos y fosas en molares</li>
                <li><strong>Instrucciones de higiene:</strong> Técnicas personalizadas de cepillado y uso de hilo dental</li>
              </ul>
            </div>

            <div className="type-card">
              <h3>Tratamiento de Caries</h3>
              <ul>
                <li><strong>Obturaciones (empastes):</strong> Restauración con resinas compuestas estéticas</li>
                <li><strong>Reconstrucciones:</strong> Para caries extensas con materiales de última generación</li>
                <li><strong>Incrustaciones:</strong> Restauraciones indirectas de porcelana o composite</li>
                <li><strong>Tratamiento sin dolor:</strong> Anestesia local efectiva y técnicas mínimamente invasivas</li>
                <li><strong>Remoción de amalgamas:</strong> Sustitución segura de empastes metálicos antiguos</li>
              </ul>
            </div>

            <div className="type-card">
              <h3>Tratamientos Restauradores</h3>
              <ul>
                <li><strong>Coronas dentales:</strong> Restauración completa de dientes dañados</li>
                <li><strong>Puentes fijos:</strong> Reemplazo de dientes perdidos</li>
                <li><strong>Reparación de fracturas:</strong> Restauración de dientes rotos o astillados</li>
                <li><strong>Recementación:</strong> Fijación de coronas o puentes despegados</li>
                <li><strong>Prótesis removibles:</strong> Soluciones parciales o totales para ausencias dentales</li>
              </ul>
            </div>

            <div className="type-card">
              <h3>Urgencias Dentales</h3>
              <ul>
                <li><strong>Dolor dental agudo:</strong> Diagnóstico y alivio inmediato</li>
                <li><strong>Traumatismos:</strong> Atención de golpes y accidentes</li>
                <li><strong>Abscesos:</strong> Tratamiento de infecciones agudas</li>
                <li><strong>Dientes flojos:</strong> Estabilización y tratamiento</li>
                <li><strong>Sangrado:</strong> Control de hemorragias</li>
                <li><strong>Disponibilidad:</strong> Atención de urgencias en horarios extendidos</li>
              </ul>
            </div>

            <div className="type-card featured">
              <div className="featured-badge">Tecnología Avanzada</div>
              <h3>Odontología Digital</h3>
              <ul>
                <li><strong>Escáner intraoral 3D:</strong> Impresiones digitales sin moldes incómodos</li>
                <li><strong>Sistema CAD/CAM:</strong> Diseño y fabricación de restauraciones en el mismo día</li>
                <li><strong>Radiografía digital:</strong> 90% menos radiación que métodos convencionales</li>
                <li><strong>Fotografía digital:</strong> Registro preciso de evolución del tratamiento</li>
                <li><strong>Software de planificación:</strong> Visualización del resultado antes del tratamiento</li>
                <li><strong>Expediente digital:</strong> Toda tu información médica disponible al instante</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Proceso de atención */}
      <section className="process-section">
        <div className="container">
          <h2>Tu Primera Visita Paso a Paso</h2>
          <div className="process-grid">
            <div className="process-step">
              <div className="step-number">1</div>
              <h3>Recepción y Registro</h3>
              <p>
                Te damos la bienvenida y registramos tu historial médico y dental completo.
                Completarás un cuestionario de salud para que conozcamos tus necesidades.
              </p>
            </div>
            <div className="process-step">
              <div className="step-number">2</div>
              <h3>Examen Clínico Completo</h3>
              <p>
                Realizamos una evaluación exhaustiva de dientes, encías, mordida y articulación.
                Incluye revisión de tejidos blandos y detección de cáncer oral.
              </p>
            </div>
            <div className="process-step">
              <div className="step-number">3</div>
              <h3>Diagnóstico Digital</h3>
              <p>
                Tomamos radiografías digitales, fotografías y escáner 3D si es necesario.
                Toda la información se procesa en tiempo real.
              </p>
            </div>
            <div className="process-step">
              <div className="step-number">4</div>
              <h3>Plan de Tratamiento Personalizado</h3>
              <p>
                Te explicamos el diagnóstico y todas las opciones de tratamiento disponibles,
                con costos y plazos claros. Tú decides el mejor camino para ti.
              </p>
            </div>
            <div className="process-step">
              <div className="step-number">5</div>
              <h3>Tratamiento Inmediato (si aplica)</h3>
              <p>
                En muchos casos podemos realizar limpieza dental o tratamientos simples en la
                misma visita, optimizando tu tiempo.
              </p>
            </div>
            <div className="process-step">
              <div className="step-number">6</div>
              <h3>Seguimiento Continuo</h3>
              <p>
                Programamos tus revisiones periódicas (cada 6 meses) y te enviamos recordatorios.
                Mantenemos tu salud bucal óptima a largo plazo.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Información importante */}
      <section className="info-section">
        <div className="container">
          <h2>Información Importante</h2>
          <div className="info-grid">
            <div className="info-card">
              <h3>Frecuencia de Visitas</h3>
              <p>
                Se recomienda una revisión dental cada 6 meses para mantener una salud bucal óptima.
                Pacientes con enfermedad periodontal o alto riesgo de caries pueden requerir visitas
                más frecuentes (cada 3-4 meses).
              </p>
            </div>
            <div className="info-card">
              <h3>Sin Dolor</h3>
              <p>
                Todos nuestros tratamientos se realizan con anestesia local efectiva. Utilizamos
                técnicas modernas de sedación consciente para pacientes con ansiedad dental.
                Tu comodidad es nuestra prioridad.
              </p>
            </div>
            <div className="info-card">
              <h3>Duración</h3>
              <p>
                Revisión completa inicial: 45-60 minutos. Limpieza dental: 30-45 minutos.
                Empaste simple: 30-45 minutos. Tratamientos complejos requieren citas adicionales.
                Te informamos el tiempo necesario antes de cada procedimiento.
              </p>
            </div>
            <div className="info-card">
              <h3>Inversión</h3>
              <p>
                Ofrecemos planes de prevención con descuentos en limpiezas y revisiones.
                Financiación disponible para tratamientos restauradores. Aceptamos seguros
                dentales y trabajamos con las principales aseguradoras.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Cuidados en casa */}
      <section className="care-section">
        <div className="container">
          <h2>Cuidados en Casa para una Salud Bucal Óptima</h2>
          <div className="care-grid">
            <div className="care-item">
              <h3>Cepillado Correcto</h3>
              <ul>
                <li>Cepilla tus dientes al menos 2 veces al día durante 2 minutos</li>
                <li>Usa un cepillo de cerdas suaves o eléctrico</li>
                <li>Cambia tu cepillo cada 3 meses</li>
                <li>Cepilla con técnica suave en ángulo de 45°</li>
                <li>No olvides cepillar la lengua para eliminar bacterias</li>
              </ul>
            </div>
            <div className="care-item">
              <h3>Hilo Dental Diario</h3>
              <ul>
                <li>Usa hilo dental al menos una vez al día</li>
                <li>El mejor momento es antes de dormir</li>
                <li>Limpia entre todos los dientes, incluso los de atrás</li>
                <li>Usa técnica en "C" rodeando el diente</li>
                <li>Considera usar irrigador dental para mayor efectividad</li>
              </ul>
            </div>
            <div className="care-item">
              <h3>Enjuague Bucal</h3>
              <ul>
                <li>Usa enjuague antimicrobiano 1-2 veces al día</li>
                <li>Enjuaga durante 30 segundos</li>
                <li>No comas ni bebas durante 30 minutos después</li>
                <li>Consulta qué enjuague es mejor para ti</li>
              </ul>
            </div>
            <div className="care-item">
              <h3>Alimentación Saludable</h3>
              <ul>
                <li>Limita el consumo de azúcares y alimentos ácidos</li>
                <li>Bebe agua después de las comidas</li>
                <li>Come alimentos ricos en calcio y vitaminas</li>
                <li>Evita picar entre comidas constantemente</li>
                <li>Mastica chicle sin azúcar para estimular la saliva</li>
              </ul>
            </div>
            <div className="care-item">
              <h3>Hábitos Protectores</h3>
              <ul>
                <li>No fumes ni uses productos de tabaco</li>
                <li>Usa protector bucal para deportes de contacto</li>
                <li>No uses tus dientes para abrir objetos</li>
                <li>Trata el bruxismo con una férula nocturna</li>
                <li>Hidrátate adecuadamente para producir saliva</li>
              </ul>
            </div>
            <div className="care-item">
              <h3>Visitas Regulares</h3>
              <ul>
                <li>Acude a revisión cada 6 meses</li>
                <li>No esperes a tener dolor para ir al dentista</li>
                <li>Informa cualquier cambio o molestia</li>
                <li>Sigue las recomendaciones de tu dentista</li>
                <li>Mantén al día tus limpiezas profesionales</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="faq-section">
        <div className="container">
          <h2>Preguntas Frecuentes</h2>
          <div className="faq-grid">
            <div className="faq-item">
              <h3>¿Con qué frecuencia debo ir al dentista?</h3>
              <p>
                Lo ideal es cada 6 meses para revisión y limpieza profesional. Sin embargo, si tienes
                enfermedad periodontal, caries recurrentes o eres fumador, podrías necesitar visitas
                cada 3-4 meses. Tu dentista te indicará la frecuencia óptima para tu caso.
              </p>
            </div>
            <div className="faq-item">
              <h3>¿Duelen los tratamientos dentales?</h3>
              <p>
                No. Utilizamos anestesia local efectiva para todos los procedimientos que pudieran
                causar molestia. La odontología moderna es prácticamente indolora. Para pacientes
                con ansiedad, ofrecemos opciones de sedación consciente.
              </p>
            </div>
            <div className="faq-item">
              <h3>¿Qué incluye una limpieza dental profesional?</h3>
              <p>
                Incluye remoción de placa y sarro con ultrasonido, pulido de dientes, aplicación
                de flúor, revisión completa de dientes y encías, y recomendaciones personalizadas
                de higiene oral. Dura entre 30-45 minutos.
              </p>
            </div>
            <div className="faq-item">
              <h3>¿Cuánto dura un empaste?</h3>
              <p>
                Los empastes de resina compuesta bien realizados pueden durar 7-10 años o más con
                el cuidado adecuado. La duración depende del tamaño del empaste, su ubicación, tus
                hábitos de higiene y la presión de masticación.
              </p>
            </div>
            <div className="faq-item">
              <h3>¿Es segura la radiografía dental?</h3>
              <p>
                Sí, completamente. Nuestras radiografías digitales emiten 90% menos radiación que
                las convencionales. La cantidad de radiación es mínima y comparable a la que recibes
                en un día de exposición natural al sol.
              </p>
            </div>
            <div className="faq-item">
              <h3>¿Puedo comer después de un empaste?</h3>
              <p>
                Con empastes de resina compuesta, puedes comer inmediatamente después ya que
                endurecen al instante con luz LED. Sin embargo, si se usó anestesia, espera 2-3
                horas hasta que desaparezca el efecto para evitar morderte la mejilla o lengua.
              </p>
            </div>
            <div className="faq-item">
              <h3>¿Qué hago si tengo una emergencia dental?</h3>
              <p>
                Llámanos inmediatamente. Atendemos emergencias durante horario laboral y tenemos
                protocolo de urgencias fuera de horario. Para dolor intenso, fracturas o
                traumatismos, te atenderemos el mismo día.
              </p>
            </div>
            <div className="faq-item">
              <h3>¿Aceptan seguros dentales?</h3>
              <p>
                Sí, trabajamos con las principales aseguradoras y procesamos tu reembolso
                directamente. También ofrecemos planes de financiación propios y opciones de
                pago flexibles para tratamientos más extensos.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="cta-section">
        <div className="container">
          <h2>Comienza Tu Camino a una Sonrisa Saludable</h2>
          <p>
            Agenda tu revisión dental completa hoy mismo. Primera consulta con diagnóstico
            digital incluido sin costo adicional.
          </p>
          <Link to="/contacto" className="btn-primary">
            Agendar Cita Ahora
          </Link>
        </div>
      </section>
    </div>
  );
};

export default OdontologiaGeneral;
