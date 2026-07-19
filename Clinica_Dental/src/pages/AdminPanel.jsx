import { useEffect, useMemo, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { TREATMENT_NAMES } from '../constants/treatments';
import './AdminPanel.css';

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
const FIRST_APPOINTMENT_FIXED_COST = 200;

const DENTIST_PANEL_SECTIONS = [
  { key: 'agendar', label: 'Agendar cita' },
  { key: 'fotos', label: 'Fotos de tratamientos' },
  { key: 'citas', label: 'Citas registradas' },
  { key: 'notificaciones', label: 'Notificaciones por correo' }
];

const parseTimeToMinutes = (timeValue) => {
  const [hours, minutes] = timeValue.split(':').map(Number);
  return hours * 60 + minutes;
};

const formatDate = (dateISO, options) => {
  return new Date(`${dateISO}T00:00:00`).toLocaleDateString('es-MX', options);
};

const formatMoney = (value) => {
  return new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN',
    maximumFractionDigits: 2
  }).format(Number(value || 0));
};

const formatDateTime = (value) => {
  if (!value) {
    return 'Sin fecha';
  }

  return new Date(value).toLocaleString('es-MX', {
    year: 'numeric',
    month: 'short',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
  });
};

const normalizeAppointment = (row) => {
  const appointmentDate = row.fecha_hora ? new Date(row.fecha_hora) : new Date();
  const hours = String(appointmentDate.getHours()).padStart(2, '0');
  const minutes = String(appointmentDate.getMinutes()).padStart(2, '0');

  return {
    id: row.id_cita,
    motivo: row.motivo || 'motivo sin definir',
    revisionDentista: row.revision_dentista || '',
    agendadaPor: row.agendada_por || 'admin',
    paciente: row.paciente_nombre || 'Paciente sin nombre',
    pacienteCorreo: row.paciente_correo || 'Sin correo',
    dentista: row.dentista_nombre || 'Sin asignar',
    dentistaTitulo: row.dentista_titulo || 'Sin especialidad',
    costo: Number(row.costo || 0),
    fechaISO: appointmentDate.toISOString().slice(0, 10),
    fechaHora: row.fecha_hora,
    hora: `${hours}:${minutes}`,
    duracionMin: row.duracion_min || 45,
    estado: row.estado || 'pendiente',
    googleCalendarUrl: row.google_event_link || '',
    googleEventId: row.google_event_id || ''
  };
};

const AdminPanel = () => {
  const { authToken, isDentista } = useAuth();
  const [appointments, setAppointments] = useState([]);
  const [loadingAppointments, setLoadingAppointments] = useState(true);
  const [appointmentsError, setAppointmentsError] = useState('');
  const [appointmentFilter, setAppointmentFilter] = useState('todas');
  const [selectedDate, setSelectedDate] = useState('');

  const [motivosCatalog, setMotivosCatalog] = useState([]);
  const [dentistaReviewOptions, setDentistaReviewOptions] = useState([]);
  const [pacientesOptions, setPacientesOptions] = useState([]);
  const [dentistasOptions, setDentistasOptions] = useState([]);
  const [loadingLists, setLoadingLists] = useState(true);
  const [listsError, setListsError] = useState('');

  const [createForm, setCreateForm] = useState({
    idPaciente: '',
    idDentista: '',
    motivo: '',
    revisionDentista: '',
    fecha: '',
    hora: '',
    duracionMin: '45',
    costo: '',
    primeraCita: false,
    estado: 'pendiente'
  });
  const [createLoading, setCreateLoading] = useState(false);
  const [createError, setCreateError] = useState('');
  const [createSuccess, setCreateSuccess] = useState('');
  const [cashPaymentLoadingId, setCashPaymentLoadingId] = useState(null);
  const [cashPaymentError, setCashPaymentError] = useState('');
  const [cashPaymentSuccess, setCashPaymentSuccess] = useState('');

  const [uploadedImages, setUploadedImages] = useState([]);
  const [selectedPhotoTreatment, setSelectedPhotoTreatment] = useState('');
  const [photoLoading, setPhotoLoading] = useState(false);
  const [photoError, setPhotoError] = useState('');
  const [photoSuccess, setPhotoSuccess] = useState('');

  const [cancelMailForm, setCancelMailForm] = useState({
    idCita: '',
    reason: ''
  });
  const [cancelMailLoading, setCancelMailLoading] = useState(false);
  const [cancelMailError, setCancelMailError] = useState('');
  const [cancelMailSuccess, setCancelMailSuccess] = useState('');
  const [activeSection, setActiveSection] = useState('agendar');

  const loadAppointments = async () => {
    try {
      setLoadingAppointments(true);
      const response = await api.admin.getCitas(authToken);
      const normalized = (response.citas || []).map(normalizeAppointment);
      setAppointments(normalized);
      setAppointmentsError('');

      if (normalized.length > 0) {
        const firstDate = [...new Set(normalized.map((appointment) => appointment.fechaISO))].sort()[0];
        setSelectedDate(firstDate);
      }
    } catch (error) {
      setAppointmentsError('No fue posible cargar las citas.');
    } finally {
      setLoadingAppointments(false);
    }
  };

  useEffect(() => {
    if (authToken) {
      loadAppointments();
    }
  }, [authToken]);

  useEffect(() => {
    const loadListTables = async () => {
      try {
        setLoadingLists(true);
         const [catalogResponse, pacientesResponse, dentistasResponse] = await Promise.all([
          api.catalogos.getCitasOptions(),
          api.admin.getPacientes(authToken),
          api.admin.getDentistas(authToken)
        ]);

        const motivos = catalogResponse.motivos || [];
        const opcionesDentista = catalogResponse.opcionesDentista || [];
        const pacientes = pacientesResponse.pacientes || [];
        const dentistas = dentistasResponse.dentistas || [];

        setMotivosCatalog(motivos);
        setDentistaReviewOptions(opcionesDentista);
        setPacientesOptions(pacientes);
        setDentistasOptions(dentistas);
        setListsError('');

        setCreateForm((current) => ({
          ...current,
          motivo: current.motivo || motivos[0] || '',
          revisionDentista: current.revisionDentista || opcionesDentista[0] || '',
          idPaciente: current.idPaciente || (pacientes[0] ? String(pacientes[0].id_paciente) : ''),
          idDentista: current.idDentista || (dentistas[0] ? String(dentistas[0].id_dentista) : '')
        }));
      } catch (error) {
        setListsError('No fue posible cargar opciones para agendar citas.');
      } finally {
        setLoadingLists(false);
      }
    };

    if (authToken) {
      loadListTables();
    }
  }, [authToken]);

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
      completadas: appointments.filter((appointment) => appointment.estado === 'completada').length,
      totalFacturado: appointments.reduce((acc, appointment) => acc + Number(appointment.costo || 0), 0)
    };
  }, [appointments]);

  const availableDates = useMemo(() => {
    return [...new Set(appointments.map((appointment) => appointment.fechaISO))].sort();
  }, [appointments]);

  const photoTreatmentOptions = TREATMENT_NAMES;

  useEffect(() => {
    if (!selectedDate && availableDates.length > 0) {
      setSelectedDate(availableDates[0]);
    }
  }, [availableDates, selectedDate]);

  useEffect(() => {
    if (!cancelMailForm.idCita && appointments.length > 0) {
      setCancelMailForm((current) => ({
        ...current,
        idCita: String(appointments[0].id)
      }));
    }
  }, [appointments, cancelMailForm.idCita]);

  useEffect(() => {
    setSelectedPhotoTreatment((current) => {
      if (photoTreatmentOptions.length === 0) {
        return '';
      }

      const hasCurrent = photoTreatmentOptions.some((option) => option.toLowerCase() === String(current).toLowerCase());

      if (hasCurrent) {
        return current;
      }

      return photoTreatmentOptions[0];
    });
  }, [photoTreatmentOptions]);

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

  const handleCreateFormChange = (event) => {
    const { name, value, type, checked } = event.target;

    if (name === 'primeraCita') {
      setCreateForm((current) => ({
        ...current,
        primeraCita: checked,
        costo: checked ? String(FIRST_APPOINTMENT_FIXED_COST) : ''
      }));

      return;
    }

    setCreateForm((current) => ({
      ...current,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleUploadTreatmentPhoto = async (event) => {
    const selectedFile = event.target.files?.[0];

    if (!selectedFile) {
      return;
    }

    setPhotoError('');
    setPhotoSuccess('');

    if (!selectedPhotoTreatment) {
      setPhotoError('Selecciona un tratamiento antes de subir la imagen.');
      event.target.value = '';
      return;
    }

    try {
      setPhotoLoading(true);

      const response = await api.media.uploadTreatmentImage(authToken, selectedFile, selectedPhotoTreatment);

      if (response?.image) {
        setUploadedImages((current) => [
          {
            ...response.image,
            treatment: response.image.treatment || selectedPhotoTreatment
          },
          ...current
        ]);
      }

      setPhotoSuccess('Foto subida correctamente.');
    } catch (error) {
      setPhotoError('No fue posible subir la imagen.');
    } finally {
      setPhotoLoading(false);
      event.target.value = '';
    }
  };

  const handleDeleteTreatmentPhoto = async (publicId) => {
    setPhotoError('');
    setPhotoSuccess('');

    try {
      await api.media.deleteTreatmentImage(authToken, publicId);
      setUploadedImages((current) => current.filter((image) => image.publicId !== publicId));
      setPhotoSuccess('Imagen eliminada correctamente.');
    } catch (error) {
      setPhotoError('No fue posible eliminar la imagen.');
    }
  };

  const handleCancelMailChange = (event) => {
    const { name, value } = event.target;

    setCancelMailForm((current) => ({
      ...current,
      [name]: value
    }));
  };

  const handleSendCancellationEmail = async (event) => {
    event.preventDefault();

    setCancelMailError('');
    setCancelMailSuccess('');

    const parsedIdCita = Number(cancelMailForm.idCita);

    if (!Number.isInteger(parsedIdCita) || parsedIdCita <= 0) {
      setCancelMailError('Selecciona una cita valida para notificar cancelacion.');
      return;
    }

    try {
      setCancelMailLoading(true);

      const response = await api.notifications.sendCancelacionCita(authToken, {
        idCita: parsedIdCita,
        reason: cancelMailForm.reason
      });

      setCancelMailSuccess(response.message || 'Cita cancelada y correo de cancelacion enviado correctamente.');
      setCancelMailForm((current) => ({
        ...current,
        reason: ''
      }));

      await loadAppointments();
    } catch (error) {
      setCancelMailError(error.message || 'No fue posible enviar la notificacion.');
    } finally {
      setCancelMailLoading(false);
    }
  };

  const handleCreateAppointment = async (event) => {
    event.preventDefault();

    setCreateError('');
    setCreateSuccess('');
    setCashPaymentError('');
    setCashPaymentSuccess('');

    if (!createForm.idPaciente || !createForm.idDentista || !createForm.motivo) {
      setCreateError('Selecciona paciente, dentista y motivo.');
      return;
    }

    if (!createForm.fecha || !createForm.hora) {
      setCreateError('Selecciona fecha y hora para la cita.');
      return;
    }

    if (isDentista && !createForm.revisionDentista) {
      setCreateError('Como dentista debes seleccionar la lista de revision.');
      return;
    }

    const parsedCost = createForm.primeraCita
      ? FIRST_APPOINTMENT_FIXED_COST
      : Number(createForm.costo);

    if (!createForm.primeraCita && (!Number.isFinite(parsedCost) || parsedCost <= 0)) {
      setCreateError('El costo debe ser mayor a cero.');
      return;
    }

    try {
      setCreateLoading(true);

      const createResponse = await api.admin.createCita(authToken, {
        idPaciente: Number(createForm.idPaciente),
        idDentista: Number(createForm.idDentista),
        motivo: createForm.motivo,
        revisionDentista: isDentista ? createForm.revisionDentista : '',
        fechaHora: `${createForm.fecha} ${createForm.hora}`,
        duracionMin: Number(createForm.duracionMin || 45),
        costo: parsedCost,
        primeraCita: Boolean(createForm.primeraCita),
        estado: 'pendiente',
        agendadaPor: isDentista ? 'dentista' : 'admin'
      });

      const appliedCost = Number(createResponse?.cita?.costo || parsedCost);
      const firstAppointmentApplied = Boolean(createResponse?.cita?.primeraCita);
      const firstAppointmentMessage = firstAppointmentApplied
        ? ` Se aplico costo fijo de primera cita: ${formatMoney(FIRST_APPOINTMENT_FIXED_COST)}.`
        : '';

      setCreateSuccess(
        `Cita agendada en estado pendiente con costo ${formatMoney(appliedCost)}. El paciente puede pagar desde su panel.${firstAppointmentMessage}`
      );

      setCreateForm((current) => ({
        ...current,
        fecha: '',
        hora: '',
        costo: '',
        primeraCita: false,
        estado: 'pendiente'
      }));

      await loadAppointments();
    } catch (error) {
      setCreateError('No fue posible agendar la cita.');
    } finally {
      setCreateLoading(false);
    }
  };

  const handleRegisterCashPayment = async (appointment) => {
    const parsedCitaId = Number(appointment?.id);
    const parsedAmount = Number(appointment?.costo || 0);

    setCashPaymentError('');
    setCashPaymentSuccess('');

    if (!Number.isInteger(parsedCitaId) || parsedCitaId <= 0) {
      setCashPaymentError('La cita seleccionada no es valida para registrar pago.');
      return;
    }

    if (String(appointment?.estado || '').toLowerCase() !== 'pendiente') {
      setCashPaymentError('Solo se puede registrar pago en efectivo para citas pendientes.');
      return;
    }

    if (!Number.isFinite(parsedAmount) || parsedAmount <= 0) {
      setCashPaymentError('La cita no tiene un monto valido para registrar pago en efectivo.');
      return;
    }

    try {
      setCashPaymentLoadingId(parsedCitaId);

      const response = await api.payments.registerCashPayment(authToken, {
        idCita: parsedCitaId,
        amount: parsedAmount
      });

      setCashPaymentSuccess(response.message || `Pago en efectivo registrado para la cita #${parsedCitaId}.`);
      await loadAppointments();
    } catch (error) {
      setCashPaymentError(error.message || 'No fue posible registrar el pago en efectivo.');
    } finally {
      setCashPaymentLoadingId(null);
    }
  };

  return (
    <div className="admin-panel-page">
      <div className="page-header admin-panel-header">
        <h1>Panel del Dentista</h1>
        <p>Gestiona citas, pacientes y tratamientos desde un solo lugar.</p>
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
            <p>Total facturado</p>
            <h3>{formatMoney(appointmentStats.totalFacturado)}</h3>
          </article>
        </section>

        <section className="admin-module-tabs" aria-label="Secciones del panel dentista">
          {DENTIST_PANEL_SECTIONS.map((section) => (
            <button
              key={section.key}
              type="button"
              className={`admin-module-tab ${activeSection === section.key ? 'is-active' : ''}`}
              onClick={() => setActiveSection(section.key)}
              aria-pressed={activeSection === section.key}
            >
              {section.label}
            </button>
          ))}
        </section>

        {activeSection === 'agendar' && (
          <section className="admin-module" aria-labelledby="scheduler-module-title">
          <div className="admin-module-header">
            <div>
              <h2 id="scheduler-module-title">Agendar cita</h2>
              <p>
                Completa los datos para registrar una nueva cita.
              </p>
            </div>
          </div>

          {loadingLists && <p className="admin-panel-message">Cargando opciones para agendar...</p>}
          {!loadingLists && listsError && <p className="admin-panel-message admin-panel-message-error">{listsError}</p>}

          {!loadingLists && !listsError && (
            <form className="appointment-create-form" onSubmit={handleCreateAppointment}>
              <div className="appointment-create-grid">
                <label htmlFor="create-idPaciente">Paciente</label>
                <select
                  id="create-idPaciente"
                  name="idPaciente"
                  value={createForm.idPaciente}
                  onChange={handleCreateFormChange}
                  required
                >
                  <option value="">Selecciona paciente</option>
                  {pacientesOptions.map((paciente) => (
                    <option key={paciente.id_paciente} value={paciente.id_paciente}>
                      {paciente.nombre} ({paciente.correo})
                    </option>
                  ))}
                </select>

                <label htmlFor="create-idDentista">Dentista</label>
                <select
                  id="create-idDentista"
                  name="idDentista"
                  value={createForm.idDentista}
                  onChange={handleCreateFormChange}
                  required
                >
                  <option value="">Selecciona dentista</option>
                  {dentistasOptions.map((dentista) => (
                    <option key={dentista.id_dentista} value={dentista.id_dentista}>
                      {dentista.nombre} ({dentista.titulo || 'Sin titulo'})
                    </option>
                  ))}
                </select>

                <label htmlFor="create-motivo">Motivo</label>
                <select
                  id="create-motivo"
                  name="motivo"
                  value={createForm.motivo}
                  onChange={handleCreateFormChange}
                  required
                >
                  <option value="">Selecciona motivo</option>
                  {motivosCatalog.map((motivo) => (
                    <option key={motivo} value={motivo}>
                      {motivo}
                    </option>
                  ))}
                </select>

                {isDentista && (
                  <>
                    <label htmlFor="create-revisionDentista">Lista de revision dentista</label>
                    <select
                      id="create-revisionDentista"
                      name="revisionDentista"
                      value={createForm.revisionDentista}
                      onChange={handleCreateFormChange}
                      required
                    >
                      <option value="">Selecciona revision</option>
                      {dentistaReviewOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </>
                )}

                <label htmlFor="create-fecha">Fecha</label>
                <input
                  id="create-fecha"
                  name="fecha"
                  type="date"
                  value={createForm.fecha}
                  onChange={handleCreateFormChange}
                  required
                />

                <label htmlFor="create-hora">Hora</label>
                <input
                  id="create-hora"
                  name="hora"
                  type="time"
                  value={createForm.hora}
                  onChange={handleCreateFormChange}
                  required
                />

                <label htmlFor="create-duracionMin">Duración (min)</label>
                <input
                  id="create-duracionMin"
                  name="duracionMin"
                  type="number"
                  min="15"
                  max="300"
                  step="5"
                  value={createForm.duracionMin}
                  onChange={handleCreateFormChange}
                  required
                />

                <label htmlFor="create-costo">Costo (MXN)</label>
                <input
                  id="create-costo"
                  name="costo"
                  type="number"
                  min="1"
                  step="0.01"
                  value={createForm.costo}
                  onChange={handleCreateFormChange}
                  disabled={createForm.primeraCita}
                  required={!createForm.primeraCita}
                />

                <label htmlFor="create-primeraCita">Primera cita</label>
                <div className="appointment-checkbox-row">
                  <input
                    id="create-primeraCita"
                    name="primeraCita"
                    type="checkbox"
                    checked={Boolean(createForm.primeraCita)}
                    onChange={handleCreateFormChange}
                  />
                  <span>Costo fijo de {formatMoney(FIRST_APPOINTMENT_FIXED_COST)}</span>
                </div>

                <label htmlFor="create-estado-fixed">Estado inicial</label>
                <input
                  id="create-estado-fixed"
                  type="text"
                  value="pendiente"
                  readOnly
                />
              </div>

              <button type="submit" disabled={createLoading}>
                {createLoading ? 'Agendando...' : 'Agendar cita'}
              </button>

              {createError && <p className="admin-panel-message admin-panel-message-error">{createError}</p>}
              {createSuccess && <p className="admin-panel-message admin-panel-message-success">{createSuccess}</p>}
            </form>
          )}
          </section>
        )}

        {activeSection === 'fotos' && (
          <section className="admin-module" aria-labelledby="photos-module-title">
          <div className="admin-module-header">
            <div>
              <h2 id="photos-module-title">Fotos de tratamientos</h2>
              <p>Sube y elimina fotos de casos clinicos desde el panel del dentista.</p>
            </div>
          </div>

          <div className="media-upload-box">
            <label htmlFor="treatment-photo-treatment">Tratamiento</label>
            <select
              id="treatment-photo-treatment"
              value={selectedPhotoTreatment}
              onChange={(event) => setSelectedPhotoTreatment(event.target.value)}
              disabled={photoLoading || photoTreatmentOptions.length === 0}
            >
              {photoTreatmentOptions.length === 0 ? (
                <option value="">Sin tratamientos disponibles</option>
              ) : (
                photoTreatmentOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))
              )}
            </select>

            <label htmlFor="treatment-photo-input">Seleccionar imagen</label>
            <input
              id="treatment-photo-input"
              type="file"
              accept="image/*"
              onChange={handleUploadTreatmentPhoto}
              disabled={photoLoading || !selectedPhotoTreatment}
            />
            {photoLoading && <p className="admin-panel-message">Subiendo imagen...</p>}
            {photoError && <p className="admin-panel-message admin-panel-message-error">{photoError}</p>}
            {photoSuccess && <p className="admin-panel-message admin-panel-message-success">{photoSuccess}</p>}
          </div>

          <div className="uploaded-photos-grid">
            {uploadedImages.length === 0 ? (
              <p className="admin-panel-message">Todavia no has subido fotos en esta sesion.</p>
            ) : (
              uploadedImages.map((image) => (
                <article key={image.publicId} className="uploaded-photo-card">
                  <img src={image.url} alt="Tratamiento dental" loading="lazy" />
                  <p className="uploaded-photo-treatment">Tratamiento: {image.treatment || 'Sin asignar'}</p>
                  <p className="uploaded-photo-id">{image.publicId}</p>
                  <button
                    type="button"
                    className="btn-danger"
                    onClick={() => handleDeleteTreatmentPhoto(image.publicId)}
                  >
                    Eliminar foto
                  </button>
                </article>
              ))
            )}
          </div>
          </section>
        )}

        {activeSection === 'citas' && (
          <section className="admin-module" aria-labelledby="calendar-module-title">
          <div className="admin-module-header">
            <div>
              <h2 id="calendar-module-title">Citas registradas</h2>
              <p>Agenda visual de citas por paciente, dentista, costo y estado.</p>
            </div>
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

          {cashPaymentError && <p className="admin-panel-message admin-panel-message-error">{cashPaymentError}</p>}
          {cashPaymentSuccess && <p className="admin-panel-message admin-panel-message-success">{cashPaymentSuccess}</p>}

          {loadingAppointments && <p className="admin-panel-message">Cargando citas desde backend...</p>}
          {!loadingAppointments && appointmentsError && (
            <p className="admin-panel-message admin-panel-message-error">{appointmentsError}</p>
          )}

          {!loadingAppointments && !appointmentsError && (
            <>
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

              {selectedDate && (
                <p className="calendar-current-day">
                  Agenda del {formatDate(selectedDate, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
                </p>
              )}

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
                              {STATUS_LABELS[appointment.estado] || appointment.estado}
                            </span>
                          </div>
                          <h3>{appointment.paciente}</h3>
                          <p>{appointment.motivo}</p>
                          {appointment.revisionDentista && (
                            <p className="calendar-event-extra">Revisión: {appointment.revisionDentista}</p>
                          )}
                          <p className="calendar-event-extra">Dentista: {appointment.dentista}</p>
                          <p className="calendar-event-extra">Costo: {formatMoney(appointment.costo)}</p>
                          {appointment.googleCalendarUrl ? (
                            <a href={appointment.googleCalendarUrl} target="_blank" rel="noreferrer">
                              Ver enlace
                            </a>
                          ) : (
                            <p className="calendar-event-extra calendar-event-no-link">Sin enlace disponible</p>
                          )}
                        </article>
                      ))
                    )}
                  </div>
                </div>
              </div>

              <div className="admin-citas-table-wrapper">
                <h3>Listado de citas</h3>
                <div className="admin-citas-table-scroll">
                  <table className="admin-citas-table">
                    <thead>
                      <tr>
                        <th>Fecha/Hora</th>
                        <th>Paciente</th>
                        <th>Dentista</th>
                        <th>Motivo</th>
                        <th>Agendada por</th>
                        <th>Costo</th>
                        <th>Estado</th>
                        <th>Enlace</th>
                        <th>Acciones</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredAppointments.map((appointment) => (
                        <tr key={appointment.id}>
                          <td>{formatDateTime(appointment.fechaHora)}</td>
                          <td>
                            <strong>{appointment.paciente}</strong>
                            <span>{appointment.pacienteCorreo}</span>
                          </td>
                          <td>
                            <strong>{appointment.dentista}</strong>
                            <span>{appointment.dentistaTitulo}</span>
                          </td>
                          <td>
                            <strong>{appointment.motivo}</strong>
                            {appointment.revisionDentista && <span>{appointment.revisionDentista}</span>}
                          </td>
                          <td>{appointment.agendadaPor}</td>
                          <td>{formatMoney(appointment.costo)}</td>
                          <td>
                            <span className={`status-pill status-${appointment.estado}`}>
                              {STATUS_LABELS[appointment.estado] || appointment.estado}
                            </span>
                          </td>
                          <td>
                            {appointment.googleCalendarUrl ? (
                              <a href={appointment.googleCalendarUrl} target="_blank" rel="noreferrer">
                                Abrir evento
                              </a>
                            ) : (
                              <span>Sin enlace</span>
                            )}
                          </td>
                          <td>
                            {appointment.estado === 'pendiente' ? (
                              Number(appointment.costo || 0) > 0 ? (
                                <button
                                  type="button"
                                  className="inline-action-button"
                                  onClick={() => handleRegisterCashPayment(appointment)}
                                  disabled={cashPaymentLoadingId === appointment.id}
                                >
                                  {cashPaymentLoadingId === appointment.id ? 'Registrando...' : 'Pago en efectivo'}
                                </button>
                              ) : (
                                <span>Sin monto</span>
                              )
                            ) : (
                              <span>Sin acciones</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}
          </section>
        )}

        {activeSection === 'notificaciones' && (
          <section className="admin-module" aria-labelledby="notifications-module-title">
          <div className="admin-module-header">
            <div>
              <h2 id="notifications-module-title">Notificaciones por correo</h2>
              <p>Cancela la cita seleccionada y envia el correo de notificacion al paciente.</p>
            </div>
          </div>

          <form className="cancel-mail-form" onSubmit={handleSendCancellationEmail}>
            <label htmlFor="cancel-mail-idCita">Cita a notificar</label>
            <select
              id="cancel-mail-idCita"
              name="idCita"
              value={cancelMailForm.idCita}
              onChange={handleCancelMailChange}
              disabled={cancelMailLoading}
              required
            >
              <option value="">Selecciona una cita</option>
              {appointments.map((appointment) => (
                <option key={appointment.id} value={appointment.id}>
                  #{appointment.id} - {appointment.paciente} - {formatDateTime(appointment.fechaHora)}
                </option>
              ))}
            </select>

            <label htmlFor="cancel-mail-reason">Motivo de cancelacion</label>
            <textarea
              id="cancel-mail-reason"
              name="reason"
              rows="3"
              value={cancelMailForm.reason}
              onChange={handleCancelMailChange}
              placeholder="Explica por que se cancelo la cita"
              disabled={cancelMailLoading}
              required
            />

            <button type="submit" disabled={cancelMailLoading}>
              {cancelMailLoading ? 'Cancelando y enviando...' : 'Cancelar cita y enviar correo'}
            </button>

            {cancelMailError && <p className="admin-panel-message admin-panel-message-error">{cancelMailError}</p>}
            {cancelMailSuccess && <p className="admin-panel-message admin-panel-message-success">{cancelMailSuccess}</p>}
          </form>
          </section>
        )}
      </div>
    </div>
  );
};

export default AdminPanel;
