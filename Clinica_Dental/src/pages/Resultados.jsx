

const Resultados = () => {
  const casos = [
    {
      tipo: 'Implantes Dentales',
      edad: '47 años',
      descripcion: 'Rehabilitación completa con diseño de flujo digital apoyado en IA'
    },
    {
      tipo: 'Invisalign',
      edad: '32 años',
      descripcion: 'Corrección de maloclusión con ortodoncia invisible en 12 meses'
    },
    {
      tipo: 'Carillas Dentales',
      edad: '28 años',
      descripcion: 'Transformación estética completa con carillas de porcelana'
    },
    {
      tipo: 'Blanqueamiento',
      edad: '35 años',
      descripcion: 'Blanqueamiento profesional con resultados duraderos'
    }
  ];

  return (
    <div className="resultados-page">
      <div className="page-header">
        <h1>Nuestros Resultados</h1>
        <p>Resultados reales que reflejan nuestro compromiso con la calidad</p>
      </div>

      <div className="resultados-container">
        <div className="intro-text">
          <h2>Transformaciones que cambian vidas</h2>
          <p>
            Cada sonrisa es única y merece un tratamiento personalizado. Aquí podrás ver 
            algunos de los casos de éxito de nuestros pacientes que confiaron en nosotros 
            para mejorar su salud dental y recuperar su confianza.
          </p>
        </div>

        <div className="casos-grid">
          {casos.map((caso, index) => (
            <div key={index} className="caso-card">
              <div className="caso-images">
                <div className="image-box">
                  <span className="image-label">Antes</span>
                  <div className="image-placeholder"></div>
                </div>
                <div className="image-box">
                  <span className="image-label">Después</span>
                  <div className="image-placeholder"></div>
                </div>
              </div>
              <div className="caso-info">
                <h3>{caso.tipo}</h3>
                <p className="caso-edad">Paciente de {caso.edad}</p>
                <p className="caso-descripcion">{caso.descripcion}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="stats-section">
          <h2>Nuestros Números</h2>
          <div className="stats-grid">
            <div className="stat-box">
              <span className="stat-number">98%</span>
              <span className="stat-label">Satisfacción</span>
            </div>
            <div className="stat-box">
              <span className="stat-number">+10,000</span>
              <span className="stat-label">Pacientes tratados</span>
            </div>
            <div className="stat-box">
              <span className="stat-number">+20</span>
              <span className="stat-label">Años de experiencia</span>
            </div>
            <div className="stat-box">
              <span className="stat-number">100%</span>
              <span className="stat-label">Compromiso</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Resultados;
