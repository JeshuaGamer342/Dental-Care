import '../styles/pages.css';

const Privacidad = () => {
  return (
    <div className="legal-page">
      <div className="legal-hero">
        <h1>Política de Privacidad</h1>
        <p>Protección y tratamiento de datos personales</p>
      </div>

      <div className="legal-content">
        <section className="legal-section">
          <h2>1. Responsable del Tratamiento</h2>
          <p>
            DentalCare, con domicilio en San Luis Rio Colorado, Sonora, México, es el responsable del
            tratamiento de sus datos personales en cumplimiento con la Ley Federal de Protección de
            Datos Personales en Posesión de los Particulares (LFPDPPP) y su Reglamento.
          </p>
          <div className="info-box">
            <p><strong>Responsable:</strong> DentalCare - Clínica Dental</p>
            <p><strong>Domicilio:</strong> San Luis Rio Colorado, Sonora, México</p>
            <p><strong>Teléfono:</strong> +52 653 111 0666</p>
          </div>
        </section>

        <section className="legal-section">
          <h2>2. Datos Personales que Recabamos</h2>
          <p>Para cumplir con las finalidades de nuestros servicios odontológicos, podemos recabar los siguientes datos:</p>
          
          <h3>Datos de Identificación y Contacto:</h3>
          <ul className="legal-list">
            <li>Nombre completo</li>
            <li>Fecha de nacimiento</li>
            <li>Domicilio</li>
            <li>Teléfono(s)</li>
            <li>Correo electrónico</li>
            <li>RFC (para facturación)</li>
          </ul>

          <h3>Datos de Salud (Datos Sensibles):</h3>
          <ul className="legal-list">
            <li>Historial médico dental</li>
            <li>Alergias y condiciones médicas</li>
            <li>Tratamientos previos</li>
            <li>Radiografías y estudios</li>
            <li>Fotografías clínicas</li>
            <li>Medicamentos actuales</li>
          </ul>

          <h3>Datos Financieros:</h3>
          <ul className="legal-list">
            <li>Información de pago</li>
            <li>Datos bancarios (si aplica)</li>
            <li>Información de seguros médicos</li>
          </ul>
        </section>

        <section className="legal-section">
          <h2>3. Finalidades del Tratamiento</h2>
          
          <h3>Finalidades Primarias (necesarias para el servicio):</h3>
          <ul className="legal-list">
            <li>Identificación y registro de pacientes</li>
            <li>Prestación de servicios odontológicos</li>
            <li>Elaboración del expediente clínico</li>
            <li>Diagnóstico y planificación de tratamientos</li>
            <li>Seguimiento médico y control de citas</li>
            <li>Facturación y cobranza</li>
            <li>Cumplimiento de obligaciones legales</li>
            <li>Atención de quejas y reclamaciones</li>
          </ul>

          <h3>Finalidades Secundarias (opcionales):</h3>
          <ul className="legal-list">
            <li>Envío de recordatorios de citas</li>
            <li>Comunicación de promociones y ofertas</li>
            <li>Encuestas de satisfacción</li>
            <li>Marketing y publicidad</li>
            <li>Mejora de nuestros servicios</li>
          </ul>
        </section>

        <section className="legal-section">
          <h2>4. Transferencia de Datos</h2>
          <p>Sus datos personales pueden ser transferidos y tratados por:</p>
          <ul className="legal-list">
            <li><strong>Laboratorios dentales:</strong> Para elaboración de prótesis y dispositivos</li>
            <li><strong>Aseguradoras:</strong> Para tramitación de coberturas (con su autorización)</li>
            <li><strong>Proveedores de servicios:</strong> Sistemas de gestión, almacenamiento en la nube</li>
            <li><strong>Autoridades sanitarias:</strong> Cuando sea requerido por ley</li>
          </ul>
          <p>
            Todas las transferencias se realizan con las medidas de seguridad adecuadas y bajo acuerdos
            de confidencialidad.
          </p>
        </section>

        <section className="legal-section">
          <h2>5. Derechos ARCO</h2>
          <p>Usted tiene derecho a:</p>
          <ul className="legal-list">
            <li><strong>Acceso:</strong> Conocer qué datos personales tenemos y para qué los utilizamos</li>
            <li><strong>Rectificación:</strong> Solicitar la corrección de datos inexactos o incompletos</li>
            <li><strong>Cancelación:</strong> Solicitar la eliminación de sus datos cuando considere que no están siendo tratados correctamente</li>
            <li><strong>Oposición:</strong> Oponerse al tratamiento de sus datos para fines específicos</li>
          </ul>

          <h3>Cómo ejercer sus derechos:</h3>
          <p>Para ejercer sus derechos ARCO, debe enviar una solicitud a:</p>
          <div className="contact-box">
            <p><strong>Domicilio:</strong> San Luis Rio Colorado, Sonora, México</p>
          </div>
          <p>La solicitud debe contener:</p>
          <ul className="legal-list">
            <li>Nombre completo y domicilio</li>
            <li>Documentos que acrediten su identidad</li>
            <li>Descripción clara del derecho que desea ejercer</li>
            <li>Documentos que soporten su solicitud (si aplica)</li>
          </ul>
          <p>Responderemos su solicitud en un plazo máximo de 20 días hábiles.</p>
        </section>

        <section className="legal-section">
          <h2>6. Revocación del Consentimiento</h2>
          <p>
            Puede revocar su consentimiento para el tratamiento de sus datos en cualquier momento, enviando
            una solicitud a privacidad@dentalcare.com
          </p>
          <p className="note">
            <strong>Nota:</strong> La revocación no será procedente cuando sea necesaria para cumplir
            obligaciones legales o derivadas de la relación médico-paciente.
          </p>
        </section>

        <section className="legal-section">
          <h2>7. Medidas de Seguridad</h2>
          <p>
            DentalCare implementa medidas de seguridad administrativas, técnicas y físicas para proteger
            sus datos personales contra daño, pérdida, alteración, destrucción o uso no autorizado:
          </p>
          <ul className="legal-list">
            <li>Acceso restringido a expedientes clínicos</li>
            <li>Sistemas informáticos con encriptación</li>
            <li>Capacitación del personal en protección de datos</li>
            <li>Acuerdos de confidencialidad con colaboradores</li>
            <li>Respaldos periódicos de información</li>
            <li>Protocolo de destrucción segura de documentos</li>
          </ul>
        </section>

        <section className="legal-section">
          <h2>8. Uso de Cookies y Tecnologías</h2>
          <p>
            Nuestro sitio web utiliza cookies y tecnologías similares. Para más información, consulte
            nuestra <a href="/cookies">Política de Cookies</a>.
          </p>
        </section>

        <section className="legal-section">
          <h2>9. Menores de Edad</h2>
          <p>
            Para el tratamiento de datos de menores de edad, requerimos el consentimiento de los padres
            o tutores legales. Los datos de menores se tratan con especial cuidado y protección.
          </p>
        </section>

        <section className="legal-section">
          <h2>10. Conservación de Datos</h2>
          <p>
            Los datos personales se conservarán durante el tiempo necesario para cumplir con las
            finalidades descritas y las obligaciones legales aplicables:
          </p>
          <ul className="legal-list">
            <li><strong>Expediente clínico:</strong> Mínimo 5 años (conforme a la NOM-004-SSA3-2012)</li>
            <li><strong>Datos fiscales:</strong> 5 años posteriores a la última declaración</li>
            <li><strong>Datos de marketing:</strong> Hasta que revoque su consentimiento</li>
          </ul>
        </section>

        <section className="legal-section">
          <h2>11. Modificaciones al Aviso de Privacidad</h2>
          <p>
            Nos reservamos el derecho de modificar este Aviso de Privacidad. Cualquier cambio será
            comunicado a través de:
          </p>
          <ul className="legal-list">
            <li>Nuestro sitio web: www.dentalcare.com</li>
            <li>En nuestras instalaciones</li>
          </ul>
          <p className="update-date">Última actualización: Mayo 2026</p>
        </section>

        <section className="legal-section">
          <h2>12. Consentimiento</h2>
          <div className="consent-box">
            <p>
              Al proporcionar sus datos personales y utilizar nuestros servicios, usted acepta que ha
              leído, entendido y aceptado los términos del presente Aviso de Privacidad.
            </p>
          </div>
        </section>

        <section className="legal-section">
          <h2>13. Contacto y Quejas</h2>
          <p>
            Para cualquier duda sobre este Aviso de Privacidad o para presentar una queja sobre el
            manejo de sus datos, contáctenos:
          </p>
          <div className="contact-box">
            <p><strong>Departamento de Privacidad</strong></p>
            <p>Teléfono: +52 653 111 0666</p>
            <p>Domicilio: San Luis Rio Colorado, Sonora, México</p>
          </div>
          <p>
            También puede presentar una queja ante el Instituto Nacional de Transparencia, Acceso a la
            Información y Protección de Datos Personales (INAI): www.inai.org.mx
          </p>
        </section>
      </div>
    </div>
  );
};

export default Privacidad;
