import { createContext, useContext, useEffect, useState } from 'react';
import api from '../services/api';

const AuthContext = createContext(null);

const sanitizeDigits = (value, maxLength = Number.POSITIVE_INFINITY) =>
  value.replace(/\D/g, '').slice(0, maxLength);

const DATE_YMD_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
const MAX_BIRTHDAY_YEARS = 100;

const normalizeBirthdayInput = (value = '') => {
  const cleanValue = String(value || '').trim();

  if (DATE_YMD_PATTERN.test(cleanValue)) {
    return cleanValue;
  }

  return sanitizeDigits(cleanValue, 8);
};

const parseBirthdayToYMD = (value = '') => {
  const cleanValue = String(value || '').trim();

  if (DATE_YMD_PATTERN.test(cleanValue)) {
    return cleanValue;
  }

  const digits = sanitizeDigits(cleanValue, 8);

  if (digits.length !== 8) {
    return null;
  }

  const day = digits.slice(0, 2);
  const month = digits.slice(2, 4);
  const year = digits.slice(4, 8);

  return `${year}-${month}-${day}`;
};

const isValidBirthdayYMD = (birthdayYMD) => {
  if (!DATE_YMD_PATTERN.test(String(birthdayYMD || ''))) {
    return false;
  }

  const [year, month, day] = birthdayYMD.split('-').map(Number);
  const date = new Date(`${birthdayYMD}T00:00:00`);

  return (
    date.getFullYear() === year
    && date.getMonth() + 1 === month
    && date.getDate() === day
  );
};

const isBirthdayNotFuture = (birthdayYMD) => {
  if (!isValidBirthdayYMD(birthdayYMD)) {
    return false;
  }

  const birthdayDate = new Date(`${birthdayYMD}T00:00:00`);
  const now = new Date();
  const todayDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  return birthdayDate <= todayDate;
};

const isBirthdayWithinMaxAge = (birthdayYMD, maxYears = MAX_BIRTHDAY_YEARS) => {
  if (!isValidBirthdayYMD(birthdayYMD)) {
    return false;
  }

  const birthdayDate = new Date(`${birthdayYMD}T00:00:00`);
  const now = new Date();
  const todayDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const oldestAllowedDate = new Date(todayDate);
  oldestAllowedDate.setFullYear(oldestAllowedDate.getFullYear() - maxYears);

  return birthdayDate >= oldestAllowedDate && birthdayDate <= todayDate;
};

const sanitizeNameInput = (name) => name.replace(/[^A-Za-zÁÉÍÓÚáéíóúÑñ ]/g, '');

const sanitizeEmailInput = (email) => {
  const cleanedValue = email.trim().toLowerCase().replace(/[^a-z0-9.@_]/g, '');
  const [localPart = '', ...domainParts] = cleanedValue.split('@');

  if (domainParts.length === 0) {
    return localPart;
  }

  return `${localPart}@${domainParts.join('')}`;
};

const NAME_PATTERN = /^[A-Za-zÁÉÍÓÚáéíóúÑñ ]+$/;
const BIRTHDAY_PATTERN = /^(\d{8}|\d{4}-\d{2}-\d{2})$/;
const PHONE_PATTERN = /^\d{10}$/;
const EMAIL_PATTERN = /^[a-z0-9._]+@[a-z0-9.]+$/;

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [authToken, setAuthToken] = useState(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const bootSession = async () => {
      const storedToken = api.getToken();

      if (!storedToken) {
        setIsReady(true);
        return;
      }

      try {
        const session = await api.auth.me(storedToken);
        setCurrentUser(session.user);
        setAuthToken(storedToken);
      } catch {
        api.saveToken(null);
      } finally {
        setIsReady(true);
      }
    };

    bootSession();
  }, []);

  const register = async ({ nombre, fechaCumpleanos, telefono, email, password }) => {
    const cleanName = sanitizeNameInput(nombre).trim().replace(/\s+/g, ' ');
    const cleanBirthday = normalizeBirthdayInput(fechaCumpleanos);
    const birthdayYMD = parseBirthdayToYMD(cleanBirthday);
    const cleanPhone = sanitizeDigits(telefono, 10);
    const cleanEmail = sanitizeEmailInput(email);
    const cleanPassword = password.trim();

    if (!cleanName || !cleanBirthday || !cleanPhone || !cleanEmail || !cleanPassword) {
      return { ok: false, message: 'Completa todos los campos.' };
    }

    if (!NAME_PATTERN.test(cleanName)) {
      return { ok: false, message: 'El nombre solo puede contener letras y espacios.' };
    }

    if (!BIRTHDAY_PATTERN.test(cleanBirthday)) {
      return { ok: false, message: 'Selecciona una fecha de nacimiento valida.' };
    }

    if (!isValidBirthdayYMD(birthdayYMD)) {
      return { ok: false, message: 'Selecciona una fecha de nacimiento valida.' };
    }

    if (!isBirthdayNotFuture(birthdayYMD)) {
      return { ok: false, message: 'La fecha de nacimiento no puede estar en el futuro.' };
    }

    if (!isBirthdayWithinMaxAge(birthdayYMD, MAX_BIRTHDAY_YEARS)) {
      return { ok: false, message: `La fecha de nacimiento debe estar dentro de los ultimos ${MAX_BIRTHDAY_YEARS} anos.` };
    }

    if (!PHONE_PATTERN.test(cleanPhone)) {
      return { ok: false, message: 'Ingresa un numero telefonico de 10 digitos.' };
    }

    if (!EMAIL_PATTERN.test(cleanEmail)) {
      return { ok: false, message: 'El email permite letras, numeros, puntos, guion bajo y @.' };
    }

    if (cleanPassword.length < 6) {
      return { ok: false, message: 'La contrasena debe tener al menos 6 caracteres.' };
    }

    try {
      await api.auth.register({
        nombre: cleanName,
        fechaCumpleanos: birthdayYMD,
        telefono: cleanPhone,
        email: cleanEmail,
        password: cleanPassword
      });

      return { ok: true, message: 'Cuenta creada correctamente.' };
    } catch (error) {
      return { ok: false, message: error.message || 'No fue posible crear la cuenta.' };
    }
  };

  const login = async ({ email, password }) => {
    const cleanEmail = sanitizeEmailInput(email);
    const cleanPassword = password.trim();

    if (!cleanEmail || !cleanPassword) {
      return { ok: false, message: 'Ingresa correo y contrasena.' };
    }

    try {
      const response = await api.auth.login({
        email: cleanEmail,
        password: cleanPassword
      });

      api.saveToken(response.token);
      setAuthToken(response.token);
      setCurrentUser(response.user);

      return { ok: true, user: response.user };
    } catch (error) {
      return { ok: false, message: error.message || 'No fue posible iniciar sesion.' };
    }
  };

  const logout = () => {
    api.saveToken(null);
    setAuthToken(null);
    setCurrentUser(null);
  };

  const isAuthenticated = Boolean(currentUser && authToken);
  const isAdmin = currentUser?.role === 'admin';
  const isDentista = currentUser?.role === 'dentista';

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        authToken,
        isAuthenticated,
        isAdmin,
        isDentista,
        isReady,
        register,
        login,
        logout,
        demoAdminCredentials: {
          email: 'admin@dentalcare.com',
          password: 'Admin123*'
        }
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth debe usarse dentro de AuthProvider.');
  }

  return context;
};
