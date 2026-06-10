import { useMemo, useState } from 'react';
import './AdminPanel.css';

const initialAppointments = [
  {
    id: 1,
    paciente: 'Mariana López',
    tratamiento: 'Invisalign - control mensual',
    fechaISO: '2026-06-10',
    hora: '09:30',
    duracionMin: 60,
    estado: 'confirmada',
    googleCalendarUrl: 'https://calendar.google.com/'
  },
  {
    id: 2,
    paciente: 'José Ramírez',
    tratamiento: 'Implantes - valoración',
    fechaISO: '2026-06-10',
    hora: '12:00',
    duracionMin: 45,
    estado: 'pendiente',
    googleCalendarUrl: 'https://calendar.google.com/'
  },
  {
    id: 3,
    paciente: 'Carolina Méndez',
    tratamiento: 'Blanqueamiento',
    fechaISO: '2026-06-11',
    hora: '10:15',
    duracionMin: 60,
    estado: 'completada',
    googleCalendarUrl: 'https://calendar.google.com/'
  },
  {
    id: 4,
    paciente: 'Fernando Ortiz',
    tratamiento: 'Periodoncia - revisión',
    fechaISO: '2026-06-11',
    hora: '16:45',
    duracionMin: 45,
    estado: 'cancelada',
    googleCalendarUrl: 'https://calendar.google.com/'
  }
];

const initialTreatments = [
  {
    id: 1,
    nombre: 'Invisalign',
    categoria: 'Ortodoncia',
    duracion: '12 a 18 meses',
    precio: '$34,900 MXN',
    descripcion: 'Alineadores transparentes con controles digitales.'
  },
  {
    id: 2,
    nombre: 'Implantes Dentales',
    categoria: 'Cirugía Oral',
    duracion: '3 a 5 meses',
    precio: '$22,000 MXN por pieza',
    descripcion: 'Rehabilitación funcional y estética con titanio.'
  }
];

const initialReviews = [
  {
    id: 1,
    autor: 'Laura Sánchez',
    fecha: '05 Jun 2026',
    rating: 5,
    comentario: 'Excelente atención, me explicaron todo el tratamiento paso a paso.',
    visible: true
  },
  {
    id: 2,
    autor: 'Carlos Núñez',
    fecha: '02 Jun 2026',
    rating: 4,
    comentario: 'Muy buena limpieza dental y trato amable del equipo.',
    visible: false
  },
  {
    id: 3,
    autor: 'Andrea Vega',
    fecha: '31 May 2026',
    rating: 5,
    comentario: 'Resultados increíbles en mi blanqueamiento, súper recomendado.',
    visible: true
  }
];

const STATUS_LABELS = {
  pendiente: 'Pendiente',
  confirmada: 'Confirmada',
  completada: 'Completada',
  cancelada: 'Cancelada'
};

const CALENDAR_START_MINUTES = 8 * 60;
const CALENDAR_END_MINUTES = 20 * 60;
const CALENDAR_STEP_MINUTES = 30;
const CALENDAR_SLOT_HEIGHT = 44;

const parseTimeToMinutes = (timeValue) => {
  const [hours, minutes] = timeValue.split(':').map(Number);
  return hours * 60 + minutes;
};

const formatDate = (dateISO, options) => {
  return new Date(`${dateISO}T00:00:00`).toLocaleDateString('es-MX', options);
};

const AdminPanel = () => {
  const [googleCalendarConnected, setGoogleCalendarConnected] = useState(true);
  const [appointments] = useState(initialAppointments);
  const [appointmentFilter, setAppointmentFilter] = useState('todas');
  const [selectedDate, setSelectedDate] = useState(initialAppointments[0].fechaISO);

  const [treatments, setTreatments] = useState(initialTreatments);
  const [treatmentForm, setTreatmentForm] = useState({
    nombre: '',
    categoria: '',
    duracion: '',
    precio: '',
    descripcion: ''
  });

  const [reviews, setReviews] = useState(initialReviews);
  const [reviewsFilter, setReviewsFilter] = useState('todas');

  const filteredAppointments = useMemo(() => {
    if (appointmentFilter === 'todas') {
      return appointments;
    }

    return appointments.filter((appointment) => appointment.estado === appointmentFilter);
  }, [appointmentFilter, appointments]);

  const appointmentStats = useMemo(() => {
    return {
      total: appointments.length,
      confirmadas: appointments.filter((appointment) => appointment.estado === 'confirmada').length,
      pendientes: appointments.filter((appointment) => appointment.estado === 'pendiente').length,
      completadas: appointments.filter((appointment) => appointment.estado === 'completada').length
    };
  }, [appointments]);

  const availableDates = useMemo(() => {
    return [...new Set(appointments.map((appointment) => appointment.fechaISO))].sort();
  }, [appointments]);

  const calendarSlots = useMemo(() => {
    const slots = [];

    for (
      let totalMinutes = CALENDAR_START_MINUTES;
      totalMinutes < CALENDAR_END_MINUTES;
      totalMinutes += CALENDAR_STEP_MINUTES
    ) {
      const hours = String(Math.floor(totalMinutes / 60)).padStart(2, '0');
      const minutes = totalMinutes % 60;

      slots.push({
        key: totalMinutes,
        label: minutes === 0 ? `${hours}:00` : ''
      });
    }

    return slots;
  }, []);

  const dayAppointments = useMemo(() => {
    return filteredAppointments
      .filter((appointment) => appointment.fechaISO === selectedDate)
      .sort((current, next) => parseTimeToMinutes(current.hora) - parseTimeToMinutes(next.hora));
  }, [filteredAppointments, selectedDate]);

  const calendarAppointments = useMemo(() => {
    return dayAppointments.filter((appointment) => {
      const start = parseTimeToMinutes(appointment.hora);
      const end = start + (appointment.duracionMin || 45);
      return end > CALENDAR_START_MINUTES && start < CALENDAR_END_MINUTES;
    });
  }, [dayAppointments]);

  const calendarHeight = calendarSlots.length * CALENDAR_SLOT_HEIGHT;

  const getAppointmentStyle = (appointment) => {
    const start = parseTimeToMinutes(appointment.hora);
    const duration = appointment.duracionMin || 45;

    const clippedStart = Math.max(start, CALENDAR_START_MINUTES);
    const clippedEnd = Math.min(start + duration, CALENDAR_END_MINUTES);
    const top = ((clippedStart - CALENDAR_START_MINUTES) / CALENDAR_STEP_MINUTES) * CALENDAR_SLOT_HEIGHT;
    const eventHeight = Math.max(
      ((clippedEnd - clippedStart) / CALENDAR_STEP_MINUTES) * CALENDAR_SLOT_HEIGHT - 6,
      48
    );

    return {
      top: `${top}px`,
      height: `${eventHeight}px`
    };
  };

  const visibleReviews = useMemo(() => {
    return reviews.filter((review) => review.visible).length;
  }, [reviews]);

  const filteredReviews = useMemo(() => {
    if (reviewsFilter === 'todas') {
      return reviews;
    }

    if (reviewsFilter === 'visibles') {
      return reviews.filter((review) => review.visible);
    }

    return reviews.filter((review) => !review.visible);
  }, [reviewsFilter, reviews]);

  const handleTreatmentChange = (event) => {
    const { name, value } = event.target;
    setTreatmentForm((current) => ({
      ...current,
      [name]: value
    }));
  };

  const handleAddTreatment = (event) => {
    event.preventDefault();

    const newTreatment = {
      id: Date.now(),
      nombre: treatmentForm.nombre.trim(),
      categoria: treatmentForm.categoria.trim(),
      duracion: treatmentForm.duracion.trim(),
      precio: treatmentForm.precio.trim(),
      descripcion: treatmentForm.descripcion.trim()
    };

    if (!newTreatment.nombre || !newTreatment.categoria || !newTreatment.duracion || !newTreatment.precio) {
      return;
    }

    setTreatments((current) => [newTreatment, ...current]);
    setTreatmentForm({
      nombre: '',
      categoria: '',
      duracion: '',
      precio: '',
      descripcion: ''
    });
  };

  const toggleReviewVisibility = (reviewId) => {
    setReviews((current) =>
      current.map((review) =>
        review.id === reviewId
          ? {
              ...review,
              visible: !review.visible
            }
          : review
      )
    );
  };

  return (
    <div className="admin-panel-page">
      <div className="page-header admin-panel-header">
        <h1>Panel del Dentista (Admin)</h1>
        <p>Gestiona citas de Google Calendar, tratamientos y reseñas públicas de Google Maps.</p>
      </div>

      <div className="admin-panel-wrapper">
        <section className="admin-kpi-grid" aria-label="Resumen del panel">
          <article className="admin-kpi-card">
            <p>Total de citas</p>
            <h3>{appointmentStats.total}</h3>
          </article>
          <article className="admin-kpi-card">
            <p>Citas confirmadas</p>
            <h3>{appointmentStats.confirmadas}</h3>
          </article>
          <article className="admin-kpi-card">
            <p>Citas pendientes</p>
            <h3>{appointmentStats.pendientes}</h3>
          </article>
          <article className="admin-kpi-card">
            <p>Reseñas visibles en web</p>
            <h3>{visibleReviews}</h3>
          </article>
        </section>

        <section className="admin-module" aria-labelledby="calendar-module-title">
          <div className="admin-module-header">
            <div>
              <h2 id="calendar-module-title">Citas agendadas en Google Calendar</h2>
              <p>Vista unificada de las citas que llegan desde Calendar.</p>
            </div>
            <button
              type="button"
              className={`calendar-status ${googleCalendarConnected ? 'is-connected' : 'is-disconnected'}`}
              onClick={() => setGoogleCalendarConnected((current) => !current)}
            >
              {googleCalendarConnected ? 'Calendar conectado' : 'Conectar Calendar'}
            </button>
          </div>

          <div className="admin-module-controls">
            <label htmlFor="appointmentFilter">Filtrar por estado</label>
            <select
              id="appointmentFilter"
              value={appointmentFilter}
              onChange={(event) => setAppointmentFilter(event.target.value)}
            >
              <option value="todas">Todas</option>
              <option value="pendiente">Pendientes</option>
              <option value="confirmada">Confirmadas</option>
              <option value="completada">Completadas</option>
              <option value="cancelada">Canceladas</option>
            </select>
          </div>

          <div className="calendar-date-tabs" aria-label="Seleccionar fecha de agenda">
            {availableDates.map((dateISO) => (
              <button
                key={dateISO}
                type="button"
                className={selectedDate === dateISO ? 'is-active' : ''}
                onClick={() => setSelectedDate(dateISO)}
                aria-pressed={selectedDate === dateISO}
              >
                <span>{formatDate(dateISO, { weekday: 'short' })}</span>
                <strong>{formatDate(dateISO, { day: '2-digit', month: 'short' })}</strong>
              </button>
            ))}
          </div>

          <p className="calendar-current-day">
            Agenda del {formatDate(selectedDate, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
          </p>

          <div className="calendar-day-shell" style={{ '--calendar-height': `${calendarHeight}px` }}>
            <div className="calendar-time-column" aria-hidden="true">
              {calendarSlots.map((slot) => (
                <div key={slot.key} className="calendar-time-cell">
                  <span>{slot.label}</span>
                </div>
              ))}
            </div>

            <div className="calendar-grid-column">
              <div className="calendar-grid-lines" aria-hidden="true">
                {calendarSlots.map((slot) => (
                  <div key={slot.key} className="calendar-grid-line" />
                ))}
              </div>

              <div className="calendar-events-layer">
                {calendarAppointments.length === 0 ? (
                  <p className="calendar-empty">No hay citas para esta fecha con el filtro seleccionado.</p>
                ) : (
                  calendarAppointments.map((appointment) => (
                    <article
                      key={appointment.id}
                      className={`calendar-event calendar-event-${appointment.estado}`}
                      style={getAppointmentStyle(appointment)}
                    >
                      <div className="calendar-event-top">
                        <strong>{appointment.hora}</strong>
                        <span className={`status-pill status-${appointment.estado}`}>
                          {STATUS_LABELS[appointment.estado]}
                        </span>
                      </div>
                      <h3>{appointment.paciente}</h3>
                      <p>{appointment.tratamiento}</p>
                      <a href={appointment.googleCalendarUrl} target="_blank" rel="noreferrer">
                        Ver en Google Calendar
                      </a>
                    </article>
                  ))
                )}
              </div>
            </div>
          </div>
        </section>

        <section className="admin-module" aria-labelledby="treatments-module-title">
          <div className="admin-module-header">
            <div>
              <h2 id="treatments-module-title">Agregar nuevos tratamientos</h2>
              <p>Registra los procedimientos que el dentista aprende a manejar.</p>
            </div>
            <span className="module-badge">{treatments.length} activos</span>
          </div>

          <form className="treatment-form" onSubmit={handleAddTreatment}>
            <label htmlFor="nombre">Nombre</label>
            <input
              id="nombre"
              name="nombre"
              type="text"
              value={treatmentForm.nombre}
              onChange={handleTreatmentChange}
              placeholder="Ej. Diseño de sonrisa"
              required
            />

            <label htmlFor="categoria">Categoría</label>
            <input
              id="categoria"
              name="categoria"
              type="text"
              value={treatmentForm.categoria}
              onChange={handleTreatmentChange}
              placeholder="Ej. Estética dental"
              required
            />

            <label htmlFor="duracion">Duración estimada</label>
            <input
              id="duracion"
              name="duracion"
              type="text"
              value={treatmentForm.duracion}
              onChange={handleTreatmentChange}
              placeholder="Ej. 2 a 4 semanas"
              required
            />

            <label htmlFor="precio">Precio de referencia</label>
            <input
              id="precio"
              name="precio"
              type="text"
              value={treatmentForm.precio}
              onChange={handleTreatmentChange}
              placeholder="Ej. $15,000 MXN"
              required
            />

            <label htmlFor="descripcion">Descripción breve</label>
            <textarea
              id="descripcion"
              name="descripcion"
              rows="3"
              value={treatmentForm.descripcion}
              onChange={handleTreatmentChange}
              placeholder="Qué incluye el nuevo tratamiento..."
            />

            <button type="submit">Agregar tratamiento</button>
          </form>

          <div className="treatments-list">
            {treatments.map((treatment) => (
              <article key={treatment.id} className="treatment-item">
                <div className="treatment-item-header">
                  <h3>{treatment.nombre}</h3>
                  <span>{treatment.categoria}</span>
                </div>
                <p>{treatment.descripcion || 'Sin descripción capturada.'}</p>
                <div className="treatment-item-meta">
                  <strong>Duración: {treatment.duracion}</strong>
                  <strong>Precio: {treatment.precio}</strong>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="admin-module" aria-labelledby="reviews-module-title">
          <div className="admin-module-header">
            <div>
              <h2 id="reviews-module-title">Selección de comentarios de Google Maps</h2>
              <p>Escoge qué reseñas se mostrarán en tu web pública.</p>
            </div>
            <span className="module-badge">{visibleReviews} publicadas</span>
          </div>

          <div className="admin-module-controls">
            <label htmlFor="reviewsFilter">Mostrar</label>
            <select
              id="reviewsFilter"
              value={reviewsFilter}
              onChange={(event) => setReviewsFilter(event.target.value)}
            >
              <option value="todas">Todas</option>
              <option value="visibles">Solo visibles</option>
              <option value="ocultas">Solo ocultas</option>
            </select>
          </div>

          <div className="reviews-grid">
            {filteredReviews.map((review) => (
              <article key={review.id} className={`review-item ${review.visible ? 'is-visible' : 'is-hidden'}`}>
                <div className="review-item-header">
                  <h3>{review.autor}</h3>
                  <p>{'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}</p>
                </div>

                <p className="review-date">Publicado: {review.fecha}</p>
                <p>{review.comentario}</p>

                <label className="review-toggle">
                  <input
                    type="checkbox"
                    checked={review.visible}
                    onChange={() => toggleReviewVisibility(review.id)}
                  />
                  <span>{review.visible ? 'Se mostrará en la web' : 'No se mostrará en la web'}</span>
                </label>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default AdminPanel;
