import { useState } from 'react';

const Contacto = () => {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    mensaje: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Aquí irá la lógica para enviar el formulario
    alert('¡Gracias por contactarnos! Te responderemos pronto.');
    setFormData({ nombre: '', email: '', telefono: '', mensaje: '' });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="contacto-page">
      <div className="page-header">
        <h1>Contacto</h1>
        <p>Estamos aquí para ayudarte</p>
      </div>

      <div className="contacto-container">
        <div className="contacto-info">
          <h2>Información de Contacto</h2>
          
          <div className="info-item">

            <div>
              <h3>Dirección</h3>
              <p>Av Revolucion y 34, San Luis Rio Colorado</p>
            </div>
          </div>

          <div className="info-item">
            <div>
              <h3>Teléfono</h3>
              <p>+1 928 430 0642</p>
            </div>
          </div>

          <div className="info-item">
            <div>
              <h3>Email</h3>
              <p>info@dentalcare.com</p>
            </div>
          </div>

          <div className="info-item">

            <div>
              <h3>Horario</h3>
              <p>Lunes a Viernes: 9:00 - 20:00</p>
              <p>Sábados: 10:00 - 14:00</p>
            </div>
          </div>
        </div>

        <div className="contacto-form-container">
          <h2>Solicita tu Cita Gratis</h2>
          <form onSubmit={handleSubmit} className="contacto-form">
            <div className="form-group">
              <label htmlFor="nombre">Nombre completo *</label>
              <input
                type="text"
                id="nombre"
                name="nombre"
                value={formData.nombre}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="telefono">Teléfono *</label>
              <input
                type="tel"
                id="telefono"
                name="telefono"
                value={formData.telefono}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="mensaje">Mensaje</label>
              <textarea
                id="mensaje"
                name="mensaje"
                rows="5"
                value={formData.mensaje}
                onChange={handleChange}
                placeholder="Cuéntanos cómo podemos ayudarte..."
              ></textarea>
            </div>

            <button type="submit" className="btn-submit">
              Enviar solicitud
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contacto;
