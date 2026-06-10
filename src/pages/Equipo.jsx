

const Equipo = () => {
  const equipo = [
    {
      nombre: 'Dr. Carlos Martínez',
      especialidad: 'Director Médico',
      descripcion: 'Especialista en Implantología con más de 20 años de experiencia'
    },
    {
      nombre: 'Dra. Ana García',
      especialidad: 'Ortodoncista',
      descripcion: 'Experta en Invisalign y ortodoncia invisible'
    },
    {
      nombre: 'Dr. Luis Fernández',
      especialidad: 'Cirujano Oral',
      descripcion: 'Especializado en cirugía avanzada y extracciones complejas'
    },
    {
      nombre: 'Dra. María López',
      especialidad: 'Estética Dental',
      descripcion: 'Especialista en carillas y blanqueamiento dental'
    }
  ];

  return (
    <div className="equipo-page">
      <div className="page-header">
        <h1>Nuestro Equipo</h1>
        <p>Profesionales expertos, cercanos y preparados</p>
      </div>

      <div className="equipo-container">
        <div className="intro-section">
          <h2>Más de 20 años de experiencia</h2>
          <p>
            Contamos con un equipo multidisciplinar de especialistas comprometidos con tu salud dental. 
            Cada miembro de nuestro equipo aporta su experiencia y conocimientos para ofrecerte 
            la mejor atención posible.
          </p>
        </div>

        <div className="equipo-grid">
          {equipo.map((miembro, index) => (
            <div key={index} className="miembro-card">
              <div className="miembro-avatar">
                {miembro.nombre.charAt(0)}
              </div>
              <h3>{miembro.nombre}</h3>
              <p className="especialidad">{miembro.especialidad}</p>
              <p className="descripcion">{miembro.descripcion}</p>
            </div>
          ))}
        </div>

        <section className="valores-section">
          <h2>Nuestros Valores</h2>
          <div className="valores-grid">
            <div className="valor-item">
              <h3>Compromiso</h3>
              <p>Nos comprometemos con la salud y bienestar de cada paciente</p>
            </div>
            <div className="valor-item">
              <h3>Excelencia</h3>
              <p>Buscamos la máxima calidad en cada tratamiento</p>
            </div>
            <div className="valor-item">
              <h3>Cercanía</h3>
              <p>Trato humano y personalizado en cada visita</p>
            </div>
            <div className="valor-item">
              <h3>Innovación</h3>
              <p>Tecnología de vanguardia al servicio de tu sonrisa</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Equipo;
