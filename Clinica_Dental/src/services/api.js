const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';
const TOKEN_STORAGE_KEY = 'dentalcare_auth_token_v1';

const getToken = () => {
  if (typeof window === 'undefined') {
    return null;
  }

  return localStorage.getItem(TOKEN_STORAGE_KEY);
};

const saveToken = (token) => {
  if (typeof window === 'undefined') {
    return;
  }

  if (token) {
    localStorage.setItem(TOKEN_STORAGE_KEY, token);
    return;
  }

  localStorage.removeItem(TOKEN_STORAGE_KEY);
};

const request = async (path, { method = 'GET', body, token } = {}) => {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {})
    },
    body: body ? JSON.stringify(body) : undefined
  });

  const contentType = response.headers.get('content-type') || '';
  const payload = contentType.includes('application/json') ? await response.json() : null;

  if (!response.ok) {
    throw new Error(payload?.message || 'Error de red.');
  }

  return payload;
};

const requestForm = async (path, { method = 'POST', formData, token } = {}) => {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    method,
    headers: {
      ...(token ? { Authorization: `Bearer ${token}` } : {})
    },
    body: formData
  });

  const contentType = response.headers.get('content-type') || '';
  const payload = contentType.includes('application/json') ? await response.json() : null;

  if (!response.ok) {
    throw new Error(payload?.message || 'Error de red.');
  }

  return payload;
};

const api = {
  getToken,
  saveToken,
  auth: {
    register: (data) => request('/auth/register', { method: 'POST', body: data }),
    login: (data) => request('/auth/login', { method: 'POST', body: data }),
    requestOtp: (data) => request('/auth/otp/request', { method: 'POST', body: data }),
    verifyOtp: (data) => request('/auth/otp/verify', { method: 'POST', body: data }),
    me: (token) => request('/auth/me', { token })
  },
  admin: {
    getCitas: (token) => request('/admin/citas', { token }),
    createCita: (token, data) => request('/admin/citas', { method: 'POST', token, body: data }),
    deleteCita: (token, idCita) => request(`/admin/citas/${idCita}`, { method: 'DELETE', token }),
    getPacientes: (token) => request('/admin/pacientes', { token }),
    getDentistas: (token) => request('/admin/dentistas', { token }),
    getGoogleCalendarStatus: (token) => request('/admin/google-calendar/status', { token })
  },
  payments: {
    getStatus: (token) => request('/payments/status', { token }),
    createCheckoutSession: (token, data) => request('/payments/checkout-session', { method: 'POST', token, body: data }),
    confirmSession: (token, data) => request('/payments/confirm-session', { method: 'POST', token, body: data }),
    registerCashPayment: (token, data) => request('/payments/cash-payment', { method: 'POST', token, body: data }),
    getByCita: (token, idCita) => request(`/payments/citas/${idCita}`, { token })
  },
  media: {
    getStatus: (token) => request('/media/status', { token }),
    getTreatmentImages: ({ treatment, limit } = {}) => {
      const queryParams = new URLSearchParams();

      if (treatment) {
        queryParams.set('treatment', treatment);
      }

      if (Number.isFinite(Number(limit))) {
        queryParams.set('limit', String(limit));
      }

      const queryString = queryParams.toString();
      const path = queryString ? `/media/treatment-images?${queryString}` : '/media/treatment-images';

      return request(path);
    },
    uploadTreatmentImage: (token, file, treatment) => {
      const formData = new FormData();
      formData.append('image', file);

      if (treatment) {
        formData.append('treatment', treatment);
      }

      return requestForm('/media/treatment-image', { method: 'POST', token, formData });
    },
    deleteTreatmentImage: (token, publicId) => request(`/media/treatment-image/${encodeURIComponent(publicId)}`, {
      method: 'DELETE',
      token
    })
  },
  notifications: {
    getStatus: (token) => request('/notifications/status', { token }),
    sendCancelacionCita: (token, data) => request('/notifications/cancelacion-cita', {
      method: 'POST',
      token,
      body: data
    })
  },
  paciente: {
    getCitas: (token) => request('/paciente/citas', { token }),
    getDentistas: (token) => request('/paciente/dentistas', { token }),
    getDisponibilidad: (token, { idDentista, fecha, duracionMin }) => request(
      `/paciente/disponibilidad?idDentista=${encodeURIComponent(idDentista)}&fecha=${encodeURIComponent(fecha)}&duracionMin=${encodeURIComponent(duracionMin)}`,
      { token }
    ),
    createCita: (token, data) => request('/paciente/citas', { method: 'POST', token, body: data })
  },
  catalogos: {
    getMotivos: () => request('/catalogos/motivos'),
    getCitasOptions: () => request('/catalogos/citas-options')
  }
};

export default api;
