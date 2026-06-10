import '../styles/pages.css';

const Cookies = () => {
  return (
    <div className="legal-page">
      <div className="legal-hero">
        <h1>Política de Cookies</h1>
        <p>Información sobre el uso de cookies en nuestro sitio web</p>
      </div>

      <div className="legal-content">
        <section className="legal-section">
          <h2>1. ¿Qué son las Cookies?</h2>
          <p>
            Las cookies son pequeños archivos de texto que se almacenan en su dispositivo (computadora,
            tablet o móvil) cuando visita un sitio web. Permiten que el sitio recuerde sus acciones y
            preferencias durante un período de tiempo.
          </p>
          <div className="info-box">
            <p><strong>Información recopilada:</strong> Las cookies pueden almacenar información como
            preferencias de idioma, configuraciones, datos de sesión y comportamiento de navegación.</p>
          </div>
        </section>

        <section className="legal-section">
          <h2>2. ¿Para Qué Usamos las Cookies?</h2>
          <p>En DentalCare utilizamos cookies para:</p>
          <ul className="legal-list">
            <li>Asegurar el funcionamiento correcto del sitio web</li>
            <li>Recordar sus preferencias y configuraciones</li>
            <li>Mantener su sesión activa cuando está autenticado</li>
            <li>Analizar el tráfico y uso del sitio web</li>
            <li>Mejorar la experiencia del usuario</li>
            <li>Personalizar el contenido según sus intereses</li>
            <li>Realizar estadísticas sobre el uso del sitio</li>
          </ul>
        </section>

        <section className="legal-section">
          <h2>3. Tipos de Cookies que Utilizamos</h2>

          <h3>Por su Duración:</h3>
          <div className="cookie-type">
            <h4>Cookies de Sesión</h4>
            <p>
              Son temporales y se eliminan cuando cierra el navegador. Permiten mantener su sesión
              activa mientras navega por el sitio.
            </p>
          </div>

          <div className="cookie-type">
            <h4>Cookies Persistentes</h4>
            <p>
              Permanecen en su dispositivo durante un tiempo determinado o hasta que las elimine.
              Recuerdan sus preferencias entre visitas.
            </p>
          </div>

          <h3>Por su Finalidad:</h3>
          
          <div className="cookie-type">
            <h4>Cookies Técnicas (Necesarias)</h4>
            <p>Son esenciales para el funcionamiento del sitio web:</p>
            <ul className="legal-list">
              <li>Gestión de sesiones de usuario</li>
              <li>Seguridad y autenticación</li>
              <li>Preferencias de idioma</li>
              <li>Carrito de compra (si aplica)</li>
            </ul>
            <p className="note"><strong>Estas cookies no requieren consentimiento ya que son estrictamente necesarias.</strong></p>
          </div>

          <div className="cookie-type">
            <h4>Cookies Analíticas</h4>
            <p>Nos permiten analizar el uso del sitio web:</p>
            <ul className="legal-list">
              <li>Número de visitantes</li>
              <li>Páginas más visitadas</li>
              <li>Tiempo de permanencia</li>
              <li>Patrones de navegación</li>
              <li>Origen del tráfico</li>
            </ul>
            <p><strong>Proveedor:</strong> Google Analytics</p>
          </div>

          <div className="cookie-type">
            <h4>Cookies de Funcionalidad</h4>
            <p>Mejoran la experiencia del usuario:</p>
            <ul className="legal-list">
              <li>Recordar preferencias de visualización</li>
              <li>Recordar información de formularios</li>
              <li>Personalización del contenido</li>
              <li>Configuración de accesibilidad</li>
            </ul>
          </div>

          <div className="cookie-type">
            <h4>Cookies de Publicidad</h4>
            <p>Gestionan la publicidad personalizada:</p>
            <ul className="legal-list">
              <li>Mostrar anuncios relevantes</li>
              <li>Limitar la frecuencia de anuncios</li>
              <li>Medir la efectividad de campañas</li>
            </ul>
            <p><strong>Proveedores:</strong> Google Ads, Facebook Pixel</p>
          </div>

          <div className="cookie-type">
            <h4>Cookies de Redes Sociales</h4>
            <p>Permiten compartir contenido en redes sociales:</p>
            <ul className="legal-list">
              <li>Botones de compartir en Facebook, Instagram, Twitter</li>
              <li>Widgets de redes sociales</li>
            </ul>
          </div>
        </section>

        <section className="legal-section">
          <h2>4. Detalle de Cookies Específicas</h2>
          
          <table className="cookies-table">
            <thead>
              <tr>
                <th>Cookie</th>
                <th>Tipo</th>
                <th>Duración</th>
                <th>Finalidad</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>session_id</td>
                <td>Técnica</td>
                <td>Sesión</td>
                <td>Mantener la sesión del usuario activa</td>
              </tr>
              <tr>
                <td>cookie_consent</td>
                <td>Técnica</td>
                <td>1 año</td>
                <td>Recordar preferencias de cookies</td>
              </tr>
              <tr>
                <td>language</td>
                <td>Funcionalidad</td>
                <td>1 año</td>
                <td>Recordar preferencia de idioma</td>
              </tr>
              <tr>
                <td>_ga</td>
                <td>Analítica</td>
                <td>2 años</td>
                <td>Google Analytics - Distinguir usuarios</td>
              </tr>
              <tr>
                <td>_gid</td>
                <td>Analítica</td>
                <td>24 horas</td>
                <td>Google Analytics - Distinguir usuarios</td>
              </tr>
              <tr>
                <td>_gat</td>
                <td>Analítica</td>
                <td>1 minuto</td>
                <td>Google Analytics - Limitar solicitudes</td>
              </tr>
              <tr>
                <td>_fbp</td>
                <td>Publicidad</td>
                <td>3 meses</td>
                <td>Facebook Pixel - Seguimiento</td>
              </tr>
            </tbody>
          </table>
        </section>

        <section className="legal-section">
          <h2>5. Cookies de Terceros</h2>
          <p>
            Algunos servicios externos que utilizamos pueden instalar sus propias cookies en su
            dispositivo cuando visita nuestro sitio:
          </p>

          <div className="third-party-box">
            <h4>Google Analytics</h4>
            <p>Servicio de análisis web que nos ayuda a entender cómo interactúan los visitantes con nuestro sitio.</p>
            <p><strong>Política de privacidad:</strong> <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">https://policies.google.com/privacy</a></p>
            <p><strong>Desactivación:</strong> <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer">https://tools.google.com/dlpage/gaoptout</a></p>
          </div>

          <div className="third-party-box">
            <h4>Google Ads</h4>
            <p>Plataforma de publicidad para mostrar anuncios relevantes.</p>
            <p><strong>Política de privacidad:</strong> <a href="https://policies.google.com/technologies/ads" target="_blank" rel="noopener noreferrer">https://policies.google.com/technologies/ads</a></p>
          </div>

          <div className="third-party-box">
            <h4>Facebook Pixel</h4>
            <p>Herramienta de seguimiento para medir la efectividad de campañas publicitarias.</p>
            <p><strong>Política de privacidad:</strong> <a href="https://www.facebook.com/privacy/explanation" target="_blank" rel="noopener noreferrer">https://www.facebook.com/privacy/explanation</a></p>
          </div>

          <div className="warning-box">
            <p><strong>Importante:</strong> No tenemos control sobre las cookies de terceros. Le recomendamos
            revisar las políticas de privacidad de estos servicios.</p>
          </div>
        </section>

        <section className="legal-section">
          <h2>6. Gestión y Desactivación de Cookies</h2>
          
          <h3>Desde Nuestro Sitio Web:</h3>
          <p>
            Puede configurar sus preferencias de cookies utilizando nuestro panel de configuración
            (disponible en el banner de cookies al visitar el sitio por primera vez).
          </p>

          <h3>Desde su Navegador:</h3>
          <p>Puede configurar, bloquear o eliminar cookies desde su navegador:</p>
          
          <div className="browser-instructions">
            <h4>Google Chrome</h4>
            <p>Configuración → Privacidad y seguridad → Cookies y otros datos de sitios</p>
            <a href="https://support.google.com/chrome/answer/95647" target="_blank" rel="noopener noreferrer">Más información</a>
          </div>

          <div className="browser-instructions">
            <h4>Mozilla Firefox</h4>
            <p>Opciones → Privacidad y seguridad → Cookies y datos del sitio</p>
            <a href="https://support.mozilla.org/es/kb/cookies-informacion-que-los-sitios-web-guardan-en-" target="_blank" rel="noopener noreferrer">Más información</a>
          </div>

          <div className="browser-instructions">
            <h4>Safari</h4>
            <p>Preferencias → Privacidad → Gestionar datos del sitio web</p>
            <a href="https://support.apple.com/es-mx/guide/safari/sfri11471/mac" target="_blank" rel="noopener noreferrer">Más información</a>
          </div>

          <div className="browser-instructions">
            <h4>Microsoft Edge</h4>
            <p>Configuración → Cookies y permisos del sitio → Administrar y eliminar cookies</p>
            <a href="https://support.microsoft.com/es-es/microsoft-edge/eliminar-las-cookies-en-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09" target="_blank" rel="noopener noreferrer">Más información</a>
          </div>

          <div className="warning-box">
            <p><strong>Nota:</strong> Si desactiva las cookies, algunas funcionalidades del sitio web
            pueden no funcionar correctamente.</p>
          </div>
        </section>

        <section className="legal-section">
          <h2>7. Consecuencias de Desactivar Cookies</h2>
          <p>
            Si decide desactivar o rechazar cookies, algunas funcionalidades del sitio pueden verse afectadas:
          </p>
          <ul className="legal-list">
            <li>No podrá mantener sesiones iniciadas</li>
            <li>Tendrá que configurar preferencias en cada visita</li>
            <li>Algunas características personalizadas no estarán disponibles</li>
            <li>Es posible que el sitio funcione más lentamente</li>
            <li>No podremos recordar sus elecciones anteriores</li>
          </ul>
        </section>

        <section className="legal-section">
          <h2>8. Otras Tecnologías de Seguimiento</h2>
          <p>Además de cookies, podemos utilizar otras tecnologías similares:</p>
          
          <h4>Web Beacons (Píxeles)</h4>
          <p>
            Pequeñas imágenes invisibles que nos permiten medir la efectividad de campañas de email
            y analizar el uso del sitio.
          </p>

          <h4>Almacenamiento Local</h4>
          <p>
            Tecnología HTML5 que permite almacenar datos en su navegador de forma más persistente
            que las cookies tradicionales.
          </p>

          <h4>Fingerprinting</h4>
          <p>
            No utilizamos técnicas de huella digital del dispositivo para rastrear usuarios.
          </p>
        </section>

        <section className="legal-section">
          <h2>9. Consentimiento</h2>
          <div className="consent-box">
            <p>
              Al continuar navegando en nuestro sitio web sin modificar la configuración de cookies
              de su navegador, usted acepta el uso de cookies de acuerdo con esta política.
            </p>
            <p>
              Para las cookies no esenciales, solicitamos su consentimiento explícito mediante el
              banner de cookies que aparece al visitar el sitio por primera vez.
            </p>
          </div>
        </section>

        <section className="legal-section">
          <h2>10. Actualización de la Política</h2>
          <p>
            Podemos actualizar nuestra Política de Cookies periódicamente para reflejar cambios en
            las tecnologías utilizadas o en la legislación aplicable.
          </p>
          <p>
            Le recomendamos revisar esta página regularmente para estar informado de cualquier cambio.
          </p>
          <p className="update-date">Última actualización: Mayo 2026</p>
        </section>

        <section className="legal-section">
          <h2>11. Más Información</h2>
          <p>Para más información sobre cómo protegemos sus datos personales, consulte nuestra:</p>
          <ul className="legal-list">
            <li><a href="/privacidad">Política de Privacidad</a></li>
            <li><a href="/aviso-legal">Aviso Legal</a></li>
          </ul>
        </section>

        <section className="legal-section">
          <h2>12. Contacto</h2>
          <p>
            Si tiene dudas sobre nuestra Política de Cookies, puede contactarnos:
          </p>
          <div className="contact-box">
            <p>Teléfono: +52 653 111 0666</p>
            <p>Domicilio: San Luis Rio Colorado, Sonora, México</p>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Cookies;
