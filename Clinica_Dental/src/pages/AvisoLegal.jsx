import '../styles/pages.css';

const AvisoLegal = () => {
  return (
    <div className="legal-page">
      <div className="legal-hero">
        <h1>Aviso Legal</h1>
        <p>Información legal sobre el uso de nuestro sitio web</p>
      </div>

      <div className="legal-content">
        <section className="legal-section">
          <h2>1. Información General</h2>
          <p>
            En cumplimiento con la Ley Federal de Protección de Datos Personales en Posesión de los Particulares
            y demás normativas aplicables en México, se informa lo siguiente:
          </p>
          <div className="info-box">
            <p><strong>Denominación:</strong> DentalCare - Clínica Dental</p>
            <p><strong>Domicilio:</strong> San Luis Rio Colorado, Sonora, México</p>
            <p><strong>Teléfono:</strong> +52 653 111 0666</p>
            <p><strong>Email:</strong> info@dentalcare.com</p>
          </div>
        </section>

        <section className="legal-section">
          <h2>2. Objeto del Sitio Web</h2>
          <p>
            Este sitio web tiene como finalidad proporcionar información sobre los servicios odontológicos
            que ofrecemos, así como facilitar la comunicación entre nuestros pacientes y la clínica.
          </p>
          <p>
            La información contenida en este sitio web tiene carácter informativo y orientativo. Los
            tratamientos descritos pueden variar según el caso particular de cada paciente.
          </p>
        </section>

        <section className="legal-section">
          <h2>3. Condiciones de Uso</h2>
          <p>El acceso y uso de este sitio web implica la aceptación de las siguientes condiciones:</p>
          <ul className="legal-list">
            <li>El usuario se compromete a hacer un uso adecuado de los contenidos y servicios</li>
            <li>Queda prohibido el uso del sitio con fines ilícitos o que perjudiquen a terceros</li>
            <li>No se permite la reproducción, distribución o modificación de los contenidos sin autorización</li>
            <li>El usuario es responsable de mantener la confidencialidad de sus credenciales de acceso</li>
            <li>DentalCare se reserva el derecho de modificar estos términos en cualquier momento</li>
          </ul>
        </section>

        <section className="legal-section">
          <h2>4. Propiedad Intelectual</h2>
          <p>
            Todos los contenidos de este sitio web (textos, imágenes, marcas, gráficos, logotipos, estructura,
            diseño) son propiedad de DentalCare o de terceros que han autorizado su uso, y están protegidos
            por las leyes de propiedad intelectual e industrial aplicables.
          </p>
          <p>
            Queda prohibida la reproducción, distribución, comunicación pública y transformación de los
            contenidos sin la autorización expresa del titular de los derechos.
          </p>
        </section>

        <section className="legal-section">
          <h2>5. Responsabilidad sobre los Contenidos</h2>
          <p>
            DentalCare se esfuerza por mantener la información actualizada y precisa. Sin embargo, no garantiza
            la exactitud, vigencia o completitud de la información contenida en el sitio web.
          </p>
          <div className="warning-box">
            <p><strong>Importante:</strong> La información médica proporcionada no sustituye la consulta profesional.
            Cada caso requiere evaluación individual por parte de nuestros especialistas.</p>
          </div>
        </section>

        <section className="legal-section">
          <h2>6. Enlaces a Terceros</h2>
          <p>
            Este sitio web puede contener enlaces a sitios de terceros. DentalCare no se hace responsable
            del contenido, políticas de privacidad o prácticas de dichos sitios externos.
          </p>
          <p>
            La inclusión de enlaces no implica aprobación, patrocinio o recomendación del contenido
            de dichos sitios.
          </p>
        </section>

        <section className="legal-section">
          <h2>7. Limitación de Responsabilidad</h2>
          <p>DentalCare no se responsabiliza de:</p>
          <ul className="legal-list">
            <li>Interrupciones o errores en el acceso al sitio web</li>
            <li>Virus o elementos dañinos que puedan afectar el equipo informático del usuario</li>
            <li>Daños derivados del uso indebido del sitio web</li>
            <li>Errores u omisiones en los contenidos</li>
            <li>Decisiones tomadas basándose únicamente en la información del sitio</li>
          </ul>
        </section>

        <section className="legal-section">
          <h2>8. Protección de Datos Personales</h2>
          <p>
            El tratamiento de datos personales se rige por nuestra <a href="/privacidad">Política de Privacidad</a>,
            en cumplimiento con la Ley Federal de Protección de Datos Personales en Posesión de los Particulares.
          </p>
        </section>

        <section className="legal-section">
          <h2>9. Legislación Aplicable y Jurisdicción</h2>
          <p>
            Las presentes condiciones se rigen por la legislación mexicana. Para cualquier controversia
            derivada del uso de este sitio web, las partes se someten a los juzgados y tribunales de
            San Luis Rio Colorado, Sonora, México.
          </p>
        </section>

        <section className="legal-section">
          <h2>10. Modificaciones</h2>
          <p>
            DentalCare se reserva el derecho de modificar el presente Aviso Legal en cualquier momento.
            Se recomienda revisar periódicamente esta página para estar informado de posibles cambios.
          </p>
          <p className="update-date">Última actualización: Mayo 2026</p>
        </section>

        <section className="legal-section">
          <h2>11. Contacto</h2>
          <p>
            Para cualquier duda o consulta sobre este Aviso Legal, puede contactarnos a través de:
          </p>
          <div className="contact-box">
            <p>Email: legal@dentalcare.com</p>
            <p>Teléfono: +52 653 111 0666</p>
            <p>Dirección: San Luis Rio Colorado, Sonora, México</p>
          </div>
        </section>
      </div>
    </div>
  );
};

export default AvisoLegal;
