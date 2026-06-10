

const Testimonios = () => {
  const testimonios = [
    {
      nombre: 'María García',
      tratamiento: 'Implantes Dentales',
      valoracion: 5,
      comentario: 'Estoy muy satisfecha con mi tratamiento de implantes. El equipo es muy profesional y el resultado es perfecto.',
      fecha: 'Marzo 2026'
    },
    {
      nombre: 'Juan Martínez',
      tratamiento: 'Invisalign',
      valoracion: 5,
      comentario: 'Increíble experiencia con Invisalign. Me explicaron todo el proceso y el resultado superó mis expectativas.',
      fecha: 'Febrero 2026'
    },
    {
      nombre: 'Ana López',
      tratamiento: 'Carillas Dentales',
      valoracion: 5,
      comentario: 'Las carillas han transformado completamente mi sonrisa. Muy contenta con el trato y el resultado.',
      fecha: 'Enero 2026'
    },
    {
      nombre: 'Carlos Fernández',
      tratamiento: 'Blanqueamiento',
      valoracion: 5,
      comentario: 'Excelente servicio. El blanqueamiento quedó perfecto y todo el equipo fue muy amable.',
      fecha: 'Enero 2026'
    },
    {
      nombre: 'Laura Sánchez',
      tratamiento: 'Ortodoncia',
      valoracion: 5,
      comentario: 'Muy buena atención y muy profesionales. Recomiendo 100% esta clínica.',
      fecha: 'Diciembre 2025'
    },
    {
      nombre: 'Pedro Ruiz',
      tratamiento: 'Implantes',
      valoracion: 5,
      comentario: 'Me han puesto implantes y estoy súper contento con mi sonrisa. Gracias por todo.',
      fecha: 'Diciembre 2025'
    }
  ];

  return (
    <div className="testimonios-page">
      <div className="page-header">
        <h1>Testimonios</h1>
        <p>Lo que dicen nuestros pacientes</p>
      </div>

      <div className="testimonios-container">
        <div className="rating-banner">
          <div className="rating-summary">
            <h2>Excelente</h2>
            <p className="rating-score">4.9 de 5</p>
            <p className="rating-count">Basado en más de 600 reseñas</p>
          </div>
        </div>

        <div className="testimonios-grid">
          {testimonios.map((testimonio, index) => (
            <div key={index} className="testimonio-card">
              <div className="testimonio-header">
                <div className="testimonio-avatar">
                  {testimonio.nombre.charAt(0)}
                </div>
                <div className="testimonio-author">
                  <h3>{testimonio.nombre}</h3>
                  <p className="tratamiento-tipo">{testimonio.tratamiento}</p>
                </div>
              </div>
              
              <p className="testimonio-texto">{testimonio.comentario}</p>
              
              <p className="testimonio-fecha">{testimonio.fecha}</p>
            </div>
          ))}
        </div>

        <div className="cta-section">
          <h2>¿Quieres ser nuestro próximo caso de éxito?</h2>
          <p>Agenda tu cita gratuita y comienza tu transformación</p>
          <a href="/contacto" className="btn-cta">Pide tu cita gratis</a>
        </div>
      </div>
    </div>
  );
};

export default Testimonios;
