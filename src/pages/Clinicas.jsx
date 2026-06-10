import React from 'react';

const Clinicas = () => {
  const clinicas = [
    {
      nombre: 'DentalCare San Luis Centro',
      direccion: 'Av. Zaragoza 2123, San Luis Rio Colorado',
      telefono: '+1 928 430 0642',
      horario: 'Lun-Vie: 9:00-20:00, Sáb: 10:00-14:00'
    },
    {
      nombre: 'DentalCare San Luis Norte',
      direccion: 'Av Revolucion y 34, San Luis Rio Colorado',
      telefono: '+1 928 430 0642',
      horario: 'Lun-Vie: 9:00-20:00, Sáb: 10:00-14:00'
    },
    {
      nombre: 'DentalCare San Luis Oeste',
      direccion: 'Av San Esteban 456, San Luis Rio Colorado',
      telefono: '+1 928 430 0642',
      horario: 'Lun-Vie: 9:00-20:00, Sáb: 10:00-14:00'
    },
    {
      nombre: 'DentalCare San Luis Este',
      direccion: 'Av Obregon y 42, San Luis Rio Colorado',
      telefono: '+1 928 430 0642',
      horario: 'Lun-Vie: 9:00-20:00, Sáb: 10:00-14:00'
    }
  ];

  return (
    <div className="clinicas-page">
      <div className="page-header">
        <h1>Nuestras Clínicas</h1>
        <p>4 clínicas en San Luis Rio Colorado para ofrecerte la mejor atención cerca de ti</p>
      </div>

      <div className="clinicas-container">
        <div className="intro-section">
          <h2>Encuentra la clínica más cercana</h2>
          <p>
            Contamos con varias clínicas estratégicamente ubicadas en San Luis Rio Colorado 
            para que puedas visitarnos fácilmente. Todas nuestras clínicas cuentan 
            con las mismas instalaciones de última generación y el mismo equipo 
            médico de excelencia.
          </p>
        </div>

        <div className="clinicas-grid">
          {clinicas.map((clinica, index) => (
            <div key={index} className="clinica-card">
              <div className="clinica-image">
                <div className="image-placeholder"></div>
              </div>
              
              <div className="clinica-info">
                <h3>{clinica.nombre}</h3>
                
                <div className="info-row">
                  <span className="icon"></span>
                  <span>{clinica.direccion}</span>
                </div>
                
                <div className="info-row">
                  <span className="icon"></span>
                  <span>{clinica.telefono}</span>
                </div>
                
                <div className="info-row">
                  <span className="icon"></span>
                  <span>{clinica.horario}</span>
                </div>
                
                <a href="/contacto" className="btn-clinica">
                  Pedir cita en esta clínica
                </a>
              </div>
            </div>
          ))}
        </div>

        <section className="instalaciones-section">
          <h2>Instalaciones de Última Generación</h2>
          <div className="instalaciones-grid">
            <div className="instalacion-item">
              <div className="instalacion-icon">+</div>
              <h3>Quirófanos Modernos</h3>
              <p>Equipados con la última tecnología para garantizar tu seguridad</p>
            </div>
            
            <div className="instalacion-item">
              <div className="instalacion-icon">◊</div>
              <h3>Laboratorio Digital</h3>
              <p>Diseño y fabricación de prótesis in-house</p>
            </div>
            
            <div className="instalacion-item">
              <div className="instalacion-icon">□</div>
              <h3>Escáner 3D</h3>
              <p>Diagnóstico preciso sin molestias</p>
            </div>
            
            <div className="instalacion-item">
              <div className="instalacion-icon">🪑</div>
              <h3>Salas de Espera Confortables</h3>
              <p>Ambiente relajado y acogedor</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Clinicas;
