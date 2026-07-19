import { useCallback, useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import './MiPanel.css';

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

const MiPanel = () => {
  const { authToken, currentUser } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [citas, setCitas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [payingCitaId, setPayingCitaId] = useState(null);
  const [paymentError, setPaymentError] = useState('');
  const [paymentSuccess, setPaymentSuccess] = useState('');

  const loadCitas = useCallback(async () => {
    try {
      setLoading(true);
      const response = await api.paciente.getCitas(authToken);
      setCitas(response.citas || []);
      setError('');
    } catch (loadError) {
      setError(loadError.message || 'No fue posible cargar tus citas.');
    } finally {
      setLoading(false);
    }
  }, [authToken]);

  useEffect(() => {
    if (authToken) {
      loadCitas();
    }
  }, [authToken, loadCitas]);

  useEffect(() => {
    if (!authToken) {
      return;
    }

    const params = new URLSearchParams(location.search || '');
    const sessionId = String(params.get('session_id') || '').trim();
    const pagoStatus = String(params.get('pago') || '').trim().toLowerCase();

    if (!sessionId || pagoStatus !== 'ok') {
      return;
    }

    const confirmCheckoutSession = async () => {
      try {
        const response = await api.payments.confirmSession(authToken, { sessionId });

        if (response?.paid) {
          setPaymentSuccess('Pago confirmado correctamente. Tu cita se actualizo.');
        } else {
          setPaymentSuccess('Tu pago esta en proceso de confirmacion. Actualizando estado...');
        }
      } catch (confirmError) {
        setPaymentError(confirmError.message || 'No fue posible confirmar la sesion de pago.');
      } finally {
        await loadCitas();

        const cleanParams = new URLSearchParams(location.search || '');
        cleanParams.delete('session_id');
        cleanParams.delete('pago');

        navigate({
          pathname: location.pathname,
          search: cleanParams.toString() ? `?${cleanParams.toString()}` : ''
        }, { replace: true });
      }
    };

    confirmCheckoutSession();
  }, [authToken, location.pathname, location.search, navigate, loadCitas]);

  const handlePayCita = async (cita) => {
    setPaymentError('');
    setPaymentSuccess('');

    const parsedCitaId = Number(cita?.id_cita);
    const parsedAmount = Number(cita?.costo || 0);

    if (!Number.isInteger(parsedCitaId) || parsedCitaId <= 0) {
      setPaymentError('La cita seleccionada no es valida para cobro.');
      return;
    }

    if (String(cita?.estado || '').toLowerCase() !== 'pendiente') {
      setPaymentError('Solo puedes pagar citas en estado pendiente.');
      return;
    }

    if (!Number.isFinite(parsedAmount) || parsedAmount <= 0) {
      setPaymentError('Esta cita no tiene monto disponible para pago.');
      return;
    }

    try {
      setPayingCitaId(parsedCitaId);

      const response = await api.payments.createCheckoutSession(authToken, {
        idCita: parsedCitaId,
        amount: parsedAmount
      });

      if (!response?.url) {
        throw new Error('No fue posible abrir el enlace de pago.');
      }

      const paymentWindow = window.open(response.url, '_blank', 'noopener,noreferrer');

      if (!paymentWindow) {
        throw new Error('Tu navegador bloqueo la ventana de pago. Habilita pop-ups e intenta de nuevo.');
      }

      const handleReturnFocus = () => {
        loadCitas().catch(() => null);
        window.removeEventListener('focus', handleReturnFocus);
      };

      window.addEventListener('focus', handleReturnFocus);

      setPaymentSuccess(`Se abrió el pago para la cita #${parsedCitaId}.`);
    } catch (payError) {
      setPaymentError(payError.message || 'No fue posible iniciar el pago de la cita.');
    } finally {
      setPayingCitaId(null);
    }
  };

  const summary = useMemo(() => {
    const totalCitas = citas.length;
    const totalAgendadas = citas.filter(
      (cita) => cita.estado === 'pendiente' || cita.estado === 'confirmada'
    ).length;
    const totalHistorial = totalCitas - totalAgendadas;
    const totalGastado = citas.reduce((accumulator, cita) => accumulator + Number(cita.costo || 0), 0);

    return {
      totalCitas,
      totalAgendadas,
      totalHistorial,
      totalGastado
    };
  }, [citas]);

  const citasAgendadas = useMemo(() => {
    return citas.filter((cita) => cita.estado === 'pendiente' || cita.estado === 'confirmada');
  }, [citas]);

  const citasHistorial = useMemo(() => {
    return citas.filter((cita) => cita.estado !== 'pendiente' && cita.estado !== 'confirmada');
  }, [citas]);

  const pendingPaymentsCount = useMemo(() => {
    return citas.filter((cita) => cita.estado === 'pendiente' && Number(cita.costo || 0) > 0).length;
  }, [citas]);

  return (
    <div className="mi-panel-page">
      <div className="page-header mi-panel-header">
        <h1>Mi Panel de Citas</h1>
        <p>Hola {currentUser?.nombre}, aqui puedes ver tus citas agendadas, historial y costo de cada una.</p>
      </div>

      <div className="mi-panel-wrapper">
        <section className="mi-panel-summary" aria-label="Resumen de paciente">
          <article>
            <p>Total de citas</p>
            <h3>{summary.totalCitas}</h3>
          </article>
          <article>
            <p>Citas agendadas</p>
            <h3>{summary.totalAgendadas}</h3>
          </article>
          <article>
            <p>Citas en historial</p>
            <h3>{summary.totalHistorial}</h3>
          </article>
          <article>
            <p>Total gastado</p>
            <h3>{formatMoney(summary.totalGastado)}</h3>
          </article>
        </section>

        {!loading && !error && pendingPaymentsCount > 0 && (
          <p className="panel-message panel-message-warning">
            Tienes {pendingPaymentsCount} cita(s) pendiente(s) de pago.
          </p>
        )}

        <section className="mi-panel-list-section" aria-label="Citas agendadas e historial">
          <div className="mi-panel-list-header">
            <h2>Citas agendadas</h2>
          </div>

          {loading && <p className="panel-message">Cargando citas...</p>}
          {!loading && error && <p className="panel-message panel-message-error">{error}</p>}
          {!loading && !error && paymentError && <p className="panel-message panel-message-error">{paymentError}</p>}
          {!loading && !error && paymentSuccess && <p className="panel-message panel-message-success">{paymentSuccess}</p>}

          {!loading && !error && (
            <div className="mi-panel-list">
              {citas.length === 0 ? (
                <p className="panel-message">No tienes citas registradas.</p>
              ) : (
                citasAgendadas.length === 0 ? (
                  <p className="panel-message">No tienes citas agendadas por el momento.</p>
                ) : (
                  citasAgendadas.map((cita) => (
                    <article key={cita.id_cita} className="mi-cita-card">
                      <div>
                        <h3>{cita.motivo || 'Motivo sin definir'}</h3>
                        <p><strong>Dentista:</strong> {cita.dentista_nombre || 'Sin asignar'}</p>
                        <p><strong>Especialidad:</strong> {cita.dentista_titulo || 'No especificada'}</p>
                        {cita.revision_dentista && <p><strong>Revision:</strong> {cita.revision_dentista}</p>}
                      </div>

                      <div className="mi-cita-meta">
                        <p><strong>Fecha:</strong> {formatDateTime(cita.fecha_hora)}</p>
                        <p><strong>Estado:</strong> {cita.estado}</p>
                        <p><strong>Costo:</strong> {formatMoney(cita.costo)}</p>
                        {cita.estado === 'pendiente' && Number(cita.costo || 0) > 0 && (
                          <button
                            type="button"
                            className="mi-cita-pay-btn"
                            onClick={() => handlePayCita(cita)}
                            disabled={payingCitaId === cita.id_cita}
                          >
                            {payingCitaId === cita.id_cita ? 'Abriendo pago...' : 'Pagar ahora'}
                          </button>
                        )}
                        {cita.estado === 'pendiente' && Number(cita.costo || 0) <= 0 && (
                          <p className="mi-cita-pay-note">Esta cita no requiere pago pendiente.</p>
                        )}
                      </div>
                    </article>
                  ))
                )
              )}
            </div>
          )}
        </section>

        <section className="mi-panel-list-section" aria-label="Historial de citas">
          <div className="mi-panel-list-header">
            <h2>Historial de citas atendidas/cerradas</h2>
          </div>

          {loading && <p className="panel-message">Cargando citas...</p>}
          {!loading && error && <p className="panel-message panel-message-error">{error}</p>}

          {!loading && !error && (
            <div className="mi-panel-list">
              {citas.length === 0 ? (
                <p className="panel-message">No tienes citas registradas.</p>
              ) : (
                citasHistorial.length === 0 ? (
                  <p className="panel-message">Aun no tienes citas en historial.</p>
                ) : (
                  citasHistorial.map((cita) => (
                  <article key={cita.id_cita} className="mi-cita-card">
                    <div>
                      <h3>{cita.motivo || 'Motivo sin definir'}</h3>
                      <p><strong>Dentista:</strong> {cita.dentista_nombre || 'Sin asignar'}</p>
                      <p><strong>Especialidad:</strong> {cita.dentista_titulo || 'No especificada'}</p>
                      {cita.revision_dentista && <p><strong>Revision:</strong> {cita.revision_dentista}</p>}
                    </div>

                    <div className="mi-cita-meta">
                      <p><strong>Fecha:</strong> {formatDateTime(cita.fecha_hora)}</p>
                      <p><strong>Estado:</strong> {cita.estado}</p>
                      <p><strong>Costo:</strong> {formatMoney(cita.costo)}</p>
                    </div>
                  </article>
                  ))
                )
              )}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default MiPanel;
