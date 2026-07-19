import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

const MOTIVOS_CITA = [
  'dolor de diente',
  'tratamiento dental',
  'limpieza dental',
  'odontologia general',
  'invisalign',
  'implantes dentales',
  'carillas dentales',
  'blanqueamiento dental',
  'ortodoncia',
  'endodoncia',
  'periodoncia',
  'cirugia oral'
];

const APPOINTMENT_DURATION_MINUTES = 45;
const CLINIC_OPEN_DAYS = new Set([1, 2, 3, 4, 5, 6]);

const addOneMonth = (dateValue) => {
  const copy = new Date(dateValue.getTime());
  copy.setMonth(copy.getMonth() + 1);
  return copy;
};

const formatDateInput = (dateValue) => {
  const year = dateValue.getFullYear();
  const month = String(dateValue.getMonth() + 1).padStart(2, '0');
  const day = String(dateValue.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const isClinicOpenOnDate = (dateValueString = '') => {
  if (!dateValueString) {
    return false;
  }

  const parsedDate = new Date(`${String(dateValueString).trim()}T00:00:00`);

  if (Number.isNaN(parsedDate.getTime())) {
    return false;
  }

  return CLINIC_OPEN_DAYS.has(parsedDate.getDay());
};

const Contacto = () => {
  const navigate = useNavigate();
  const { authToken, isAuthenticated, currentUser } = useAuth();

  const today = useMemo(() => new Date(), []);
  const minDate = useMemo(() => formatDateInput(today), [today]);
  const maxDate = useMemo(() => formatDateInput(addOneMonth(today)), [today]);

  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    motivo: MOTIVOS_CITA[0],
    idDentista: '',
    fecha: '',
    hora: ''
  });

  const [dentistas, setDentistas] = useState([]);
  const [loadingDentistas, setLoadingDentistas] = useState(false);
  const [loadingSubmit, setLoadingSubmit] = useState(false);
  const [loadingAvailability, setLoadingAvailability] = useState(false);
  const [availableTimeSlots, setAvailableTimeSlots] = useState([]);
  const [availabilityMessage, setAvailabilityMessage] = useState('');
  const [feedbackError, setFeedbackError] = useState('');
  const [feedbackSuccess, setFeedbackSuccess] = useState('');

  const availableSlots = useMemo(() => {
    return availableTimeSlots.filter((slot) => slot.available);
  }, [availableTimeSlots]);

  useEffect(() => {
    if (!isAuthenticated || !authToken || currentUser?.role !== 'paciente') {
      return;
    }

    const loadDentistas = async () => {
      try {
        setLoadingDentistas(true);
        const response = await api.paciente.getDentistas(authToken);
        const items = response.dentistas || [];
        setDentistas(items);

        if (items.length > 0) {
          setFormData((current) => ({
            ...current,
            idDentista: current.idDentista || String(items[0].id_dentista)
          }));
        }
      } catch (error) {
        setFeedbackError(error.message || 'No fue posible cargar dentistas disponibles.');
      } finally {
        setLoadingDentistas(false);
      }
    };

    loadDentistas();
  }, [isAuthenticated, authToken, currentUser]);

  useEffect(() => {
    if (!isAuthenticated || !authToken || currentUser?.role !== 'paciente') {
      return;
    }

    if (!formData.idDentista || !formData.fecha) {
      setAvailableTimeSlots([]);
      setAvailabilityMessage('Selecciona dentista y fecha para cargar horarios disponibles.');
      return;
    }

    if (!isClinicOpenOnDate(formData.fecha)) {
      setAvailableTimeSlots([]);
      setAvailabilityMessage('La clinica no agenda citas en domingo.');
      return;
    }

    const loadAvailability = async () => {
      try {
        setLoadingAvailability(true);
        const response = await api.paciente.getDisponibilidad(authToken, {
          idDentista: formData.idDentista,
          fecha: formData.fecha,
          duracionMin: APPOINTMENT_DURATION_MINUTES
        });

        const slots = response.slots || [];
        setAvailableTimeSlots(slots);
        setAvailabilityMessage(response.message || 'Selecciona un horario disponible.');

        setFormData((current) => {
          const selectedSlot = slots.find((slot) => slot.time === current.hora);

          if (!selectedSlot || !selectedSlot.available) {
            return {
              ...current,
              hora: ''
            };
          }

          return current;
        });
      } catch (error) {
        setAvailableTimeSlots([]);
        setAvailabilityMessage(error.message || 'No fue posible cargar disponibilidad de horarios.');
      } finally {
        setLoadingAvailability(false);
      }
    };

    loadAvailability();
  }, [isAuthenticated, authToken, currentUser, formData.idDentista, formData.fecha]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setFeedbackError('');
    setFeedbackSuccess('');

    if (!isAuthenticated || currentUser?.role !== 'paciente') {
      setFeedbackError('Para agendar cita debes iniciar sesion como paciente.');
      return;
    }

    if (!formData.idDentista || !formData.fecha || !formData.hora) {
      setFeedbackError('Selecciona dentista, fecha y hora para agendar.');
      return;
    }

    if (!isClinicOpenOnDate(formData.fecha)) {
      setFeedbackError('La clinica no agenda citas en domingo.');
      return;
    }

    const selectedAvailableSlot = availableSlots.some((slot) => slot.time === formData.hora);

    if (!selectedAvailableSlot) {
      setFeedbackError('Selecciona una hora disponible dentro del horario de clinica.');
      return;
    }

    if (formData.fecha < minDate || formData.fecha > maxDate) {
      setFeedbackError('La fecha debe estar dentro del rango permitido (hoy a 1 mes).');
      return;
    }

    try {
      setLoadingSubmit(true);

      const response = await api.paciente.createCita(authToken, {
        motivo: formData.motivo,
        idDentista: Number(formData.idDentista),
        fechaHora: `${formData.fecha} ${formData.hora}`,
        duracionMin: APPOINTMENT_DURATION_MINUTES
      });

      let paymentMessage = 'No fue posible abrir el pago en este momento. Puedes pagarlo desde Mi Panel.';

      try {
        const checkoutResponse = await api.payments.createCheckoutSession(authToken, {
          idCita: response.citaId
        });

        if (!checkoutResponse?.url) {
          throw new Error('missing_checkout_url');
        }

        window.open(checkoutResponse.url, '_blank', 'noopener,noreferrer');
        paymentMessage = 'Se abrió el pago para completar tu cita.';
      } catch {
        paymentMessage = 'No fue posible abrir el pago en este momento. Puedes pagarlo desde Mi Panel.';
      }

      const warningText = [
        response.googleCalendar?.warning,
        response.notifications?.warning
      ].filter(Boolean).join(' ');

      const firstAppointmentCost = Number(response?.cita?.costo || 0);
      const costMessage = Number.isFinite(firstAppointmentCost) && firstAppointmentCost > 0
        ? `Costo de esta cita: $${firstAppointmentCost.toFixed(2)} MXN.`
        : '';

      setFeedbackSuccess(
        `Tu cita fue registrada en estado pendiente. ${costMessage} ${paymentMessage}`
        + (warningText ? ` ${warningText}` : '')
      );

      setFormData((current) => ({
        ...current,
        fecha: '',
        hora: ''
      }));
    } catch (error) {
      setFeedbackError(error.message || 'No fue posible agendar tu cita.');
    } finally {
      setLoadingSubmit(false);
    }
  };

  const handleChange = (e) => {
    if (e.target.name === 'fecha') {
      const nextDate = String(e.target.value || '').trim();

      if (nextDate && !isClinicOpenOnDate(nextDate)) {
        setFeedbackError('Solo puedes seleccionar lunes a sabado. Domingo no disponible.');
        setAvailabilityMessage('La clinica no agenda citas en domingo.');
        setAvailableTimeSlots([]);
        setFormData((current) => ({
          ...current,
          fecha: '',
          hora: ''
        }));
        return;
      }
    }

    setFeedbackError('');

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="contacto-page">
      <div className="page-header">
        <h1>Contacto</h1>
        <p>Agenda tu cita con fecha, hora y dentista de tu preferencia</p>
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
          <h2>Agenda tu cita</h2>

          <p className="contacto-feedback">
            Si es tu primera vez haciendo cita y escoges algun tratamiento, la primera cita sera de valoracion.
          </p>

          {!isAuthenticated && (
            <p className="contacto-feedback contacto-feedback-error">
              Inicia sesion como paciente para agendar.{' '}
              <button
                type="button"
                className="contacto-inline-link"
                onClick={() => navigate('/login')}
              >
                Ir a login
              </button>
            </p>
          )}

          {isAuthenticated && currentUser?.role !== 'paciente' && (
            <p className="contacto-feedback contacto-feedback-error">
              Este formulario de agendado esta disponible para cuentas de paciente.
            </p>
          )}

          {isAuthenticated && currentUser?.role === 'paciente' && (
            <p className="contacto-feedback">
              Rango permitido de fecha: desde hoy hasta 1 mes hacia adelante.
            </p>
          )}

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
              <label htmlFor="motivo">Tratamiento *</label>
              <select
                id="motivo"
                name="motivo"
                value={formData.motivo}
                onChange={handleChange}
                required
              >
                {MOTIVOS_CITA.map((motivo) => (
                  <option key={motivo} value={motivo}>{motivo}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="idDentista">Dentista *</label>
              <select
                id="idDentista"
                name="idDentista"
                value={formData.idDentista}
                onChange={handleChange}
                required
                disabled={!isAuthenticated || currentUser?.role !== 'paciente' || loadingDentistas}
              >
                <option value="">
                  {loadingDentistas ? 'Cargando dentistas...' : 'Selecciona dentista'}
                </option>
                {dentistas.map((dentista) => (
                  <option key={dentista.id_dentista} value={dentista.id_dentista}>
                    {dentista.nombre} ({dentista.titulo || 'Sin especialidad'})
                  </option>
                ))}
              </select>
            </div>

            <div className="form-row-2cols">
              <div className="form-group">
                <label htmlFor="fecha">Fecha *</label>
                <input
                  type="date"
                  id="fecha"
                  name="fecha"
                  value={formData.fecha}
                  onChange={handleChange}
                  min={minDate}
                  max={maxDate}
                  required
                  disabled={!isAuthenticated || currentUser?.role !== 'paciente'}
                />
              </div>

              <div className="form-group">
                <label htmlFor="hora">Hora *</label>
                <select
                  id="hora"
                  name="hora"
                  value={formData.hora}
                  onChange={handleChange}
                  required
                  disabled={
                    !isAuthenticated
                    || currentUser?.role !== 'paciente'
                    || loadingAvailability
                    || !formData.idDentista
                    || !formData.fecha
                    || availableSlots.length === 0
                  }
                >
                  <option value="">
                    {loadingAvailability
                      ? 'Cargando horarios...'
                      : 'Selecciona hora'}
                  </option>
                  {availableSlots.map((slot) => (
                    <option key={slot.time} value={slot.time}>
                      {slot.time}
                    </option>
                  ))}
                </select>
                <small className="contacto-help-text">{availabilityMessage}</small>
              </div>
            </div>

            {feedbackError && <p className="contacto-feedback contacto-feedback-error">{feedbackError}</p>}
            {feedbackSuccess && <p className="contacto-feedback contacto-feedback-success">{feedbackSuccess}</p>}

            <button
              type="submit"
              className="btn-submit"
              disabled={loadingSubmit || !isAuthenticated || currentUser?.role !== 'paciente'}
            >
              {loadingSubmit ? 'Agendando cita...' : 'Agendar cita'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contacto;
