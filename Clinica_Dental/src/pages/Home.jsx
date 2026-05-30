import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1>¿Quieres mejorar tu sonrisa?</h1>
          <p className="hero-subtitle">
            Tratamientos avanzados de estética dental y especialistas con +20 años de experiencia
          </p>
          <Link to="/contacto" className="btn-primary">
            PIDE CITA GRATIS
          </Link>
          
          <div className="stats">
            <div className="stat-item stat-card">
              <svg className="stat-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
              </svg>
              <div className="stat-content">
                <span className="stat-number">+20</span>
                <span className="stat-label">Años de experiencia</span>
              </div>
            </div>
            <div className="stat-item stat-card">
              <svg className="stat-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <circle cx="9" cy="7" r="4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M16 3.13a4 4 0 0 1 0 7.75" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <div className="stat-content">
                <span className="stat-number">+10,000</span>
                <span className="stat-label">Pacientes tratados</span>
              </div>
            </div>
            <div className="stat-item stat-card">
              <svg className="stat-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <polyline points="22 4 12 14.01 9 11.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <div className="stat-content">
                <span className="stat-number">100%</span>
                <span className="stat-label">Sin dolor</span>
              </div>
            </div>
            <div className="stat-item stat-card">
              <svg className="stat-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="5" width="20" height="14" rx="2" stroke="currentColor" strokeWidth="2"/>
                <line x1="2" y1="10" x2="22" y2="10" stroke="currentColor" strokeWidth="2"/>
              </svg>
              <div className="stat-content">
                <span className="stat-number stat-number-compact">FINANCIACIÓN</span>
                <span className="stat-label stat-highlight">a medida</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tratamientos Section */}
      <section className="treatments-section">
        <h2>Tratamientos con la última tecnología</h2>
        <div className="badges">
          <span className="badge">INTELIGENCIA ARTIFICIAL</span>
          <span className="badge">ESCÁNER 3D</span>
        </div>
        
        <div className="treatments-grid">
          <Link to="/tratamientos/odontologia" className="treatment-card">
            <h3>Odontología</h3>
            <p>Cuidado completo de tu salud dental</p>
          </Link>
          
          <Link to="/tratamientos/invisalign" className="treatment-card featured">
            <h3>Invisalign</h3>
            <p>Ortodoncia invisible</p>
          </Link>
          
          <Link to="/tratamientos/carillas" className="treatment-card">
            <h3>Carillas Dentales</h3>
            <p>Sonrisa perfecta</p>
          </Link>
          
          <Link to="/tratamientos/implantes" className="treatment-card">
            <h3>Implantes Dentales</h3>
            <p>Recupera tu sonrisa</p>
          </Link>
        </div>
        
        <Link to="/tratamientos" className="btn-secondary">
          TODOS LOS TRATAMIENTOS
        </Link>
      </section>

      {/* Resultados Section */}
      <section className="results-section">
        <h2>Estos son nuestros resultados</h2>
        <p className="section-subtitle">
          Resultados reales que reflejan nuestro compromiso con la calidad y la salud de cada paciente.
        </p>
        
        <div className="result-showcase">
          <div className="result-card">
            <div className="before-after">
              <div className="image-placeholder">Antes</div>
              <div className="image-placeholder">Después</div>
            </div>
            <div className="result-info">
              <h3>Implantes</h3>
              <p>Paciente de 47 años</p>
              <p className="result-description">
                Rehabilitación completa con diseño de flujo digital apoyado en IA
              </p>
            </div>
          </div>
        </div>
        
        <Link to="/resultados" className="btn-secondary">
          VER TODOS LOS CASOS
        </Link>
      </section>

      {/* Método Section */}
      <section className="method-section">
        <h2>El Método DentalCare</h2>
        <p className="section-subtitle">
          Un enfoque integral y personalizado para cuidar de tu salud bucodental desde la primera visita.
        </p>
        
        <div className="method-steps">
          <div className="step">
            <div className="step-number">1</div>
            <h3>Diagnóstico</h3>
            <p>
              Realizamos un estudio completo de tu salud dental mediante tecnología avanzada, 
              detectando con precisión cualquier necesidad.
            </p>
          </div>
          
          <div className="step">
            <div className="step-number">2</div>
            <h3>Plan personalizado</h3>
            <p>
              Diseñamos un plan a medida teniendo en cuenta tus objetivos, tu salud bucal 
              y tu estilo de vida.
            </p>
          </div>
          
          <div className="step">
            <div className="step-number">3</div>
            <h3>Tratamiento a tu medida</h3>
            <p>
              Aplicamos las técnicas más innovadoras para lograr resultados duraderos, 
              funcionales y estéticos.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
