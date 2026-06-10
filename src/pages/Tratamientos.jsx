import { Link } from 'react-router-dom';

const Tratamientos = () => {
  const tratamientos = [
    {
      id: 'odontologia',
      nombre: 'Odontología General',
      descripcion: 'Cuidado integral de tu salud dental'
    },
    {
      id: 'invisalign',
      nombre: 'Invisalign',
      descripcion: 'Ortodoncia invisible con alineadores transparentes'
    },
    {
      id: 'implantes',
      nombre: 'Implantes Dentales',
      descripcion: 'Recupera tus dientes con implantes de titanio'
    },
    {
      id: 'carillas',
      nombre: 'Carillas Dentales',
      descripcion: 'Mejora la estética de tu sonrisa'
    },
    {
      id: 'blanqueamiento',
      nombre: 'Blanqueamiento Dental',
      descripcion: 'Dientes más blancos y brillantes'
    },
    {
      id: 'ortodoncia',
      nombre: 'Ortodoncia',
      descripcion: 'Corrige la posición de tus dientes'
    },
    {
      id: 'endodoncia',
      nombre: 'Endodoncia',
      descripcion: 'Tratamiento de conductos radiculares'
    },
    {
      id: 'periodoncia',
      nombre: 'Periodoncia',
      descripcion: 'Cuida tus encías y previene enfermedades'
    },
    {
      id: 'cirugia',
      nombre: 'Cirugía Oral',
      descripcion: 'Extracciones y procedimientos quirúrgicos'
    }
  ];

  return (
    <div className="tratamientos-page">
      <div className="page-header">
        <h1>Nuestros Tratamientos</h1>
        <p>Soluciones dentales avanzadas con la última tecnología</p>
      </div>

      <div className="tratamientos-container">
        <div className="tratamientos-grid">
          {tratamientos.map((tratamiento) => (
            <Link
              key={tratamiento.id}
              to={`/tratamientos/${tratamiento.id}`}
              className="tratamiento-card"
            >
              <h3>{tratamiento.nombre}</h3>
              <p>{tratamiento.descripcion}</p>
            </Link>
          ))}
        </div>
      </div>

      <section className="tecnologia-section">
        <h2>Tecnología de Vanguardia</h2>
        <div className="tech-grid">
          <div className="tech-item">
            <h3>Inteligencia Artificial</h3>
            <p>Diagnósticos precisos asistidos por IA</p>
          </div>
          <div className="tech-item">
            <h3>Escáner 3D</h3>
            <p>Modelado digital de alta precisión</p>
          </div>
          <div className="tech-item">
            <h3>Diseño Digital</h3>
            <p>Planificación virtual de tratamientos</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Tratamientos;
