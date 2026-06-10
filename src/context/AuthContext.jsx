import { createContext, useContext, useEffect, useState } from 'react';

const USERS_STORAGE_KEY = 'dentalcare_users_v1';
const SESSION_STORAGE_KEY = 'dentalcare_session_v1';

const DEFAULT_ADMIN_USER = {
  id: 'admin-1',
  nombre: 'Admin DentalCare',
  email: 'admin@dentalcare.com',
  password: 'Admin123*',
  role: 'admin'
};

const AuthContext = createContext(null);

const safeParseJSON = (rawValue, fallbackValue) => {
  if (!rawValue) {
    return fallbackValue;
  }

  try {
    return JSON.parse(rawValue);
  } catch {
    return fallbackValue;
  }
};

const sanitizeDigits = (value, maxLength = Number.POSITIVE_INFINITY) =>
  value.replace(/\D/g, '').slice(0, maxLength);

const sanitizeNameInput = (name) => name.replace(/[^A-Za-zÁÉÍÓÚáéíóúÑñ ]/g, '');

const sanitizeEmailInput = (email) => {
  const cleanedValue = email.trim().toLowerCase().replace(/[^a-z0-9.@]/g, '');
  const [localPart = '', ...domainParts] = cleanedValue.split('@');

  if (domainParts.length === 0) {
    return localPart;
  }

  return `${localPart}@${domainParts.join('')}`;
};

const NAME_PATTERN = /^[A-Za-zÁÉÍÓÚáéíóúÑñ ]+$/;
const BIRTHDAY_PATTERN = /^\d{8}$/;
const PHONE_PATTERN = /^\d{8,15}$/;
const EMAIL_PATTERN = /^[a-z0-9.]+@[a-z0-9.]+$/;

export const AuthProvider = ({ children }) => {
  const [users, setUsers] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') {
      setUsers([DEFAULT_ADMIN_USER]);
      setIsReady(true);
      return;
    }

    const storedUsers = safeParseJSON(localStorage.getItem(USERS_STORAGE_KEY), null);
    const initialUsers = Array.isArray(storedUsers) && storedUsers.length > 0
      ? storedUsers
      : [DEFAULT_ADMIN_USER];

    const normalizedUsers = initialUsers.map((user) => ({
      ...user,
      nombre: user.nombre ? sanitizeNameInput(user.nombre).trim().replace(/\s+/g, ' ') : '',
      fechaCumpleanos:
        typeof user.fechaCumpleanos === 'string' ? sanitizeDigits(user.fechaCumpleanos, 8) : user.fechaCumpleanos,
      telefono: typeof user.telefono === 'string' ? sanitizeDigits(user.telefono, 15) : user.telefono,
      email: user.id === DEFAULT_ADMIN_USER.id ? DEFAULT_ADMIN_USER.email : sanitizeEmailInput(user.email || '')
    }));

    setUsers(normalizedUsers);

    if (!storedUsers || JSON.stringify(storedUsers) !== JSON.stringify(normalizedUsers)) {
      localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(normalizedUsers));
    }

    const storedSession = safeParseJSON(localStorage.getItem(SESSION_STORAGE_KEY), null);

    if (storedSession?.id) {
      const matchedUser = normalizedUsers.find((user) => user.id === storedSession.id);

      if (matchedUser) {
        setCurrentUser({
          id: matchedUser.id,
          nombre: matchedUser.nombre,
          email: matchedUser.email,
          role: matchedUser.role
        });
      }
    }

    setIsReady(true);
  }, []);

  useEffect(() => {
    if (!isReady || typeof window === 'undefined') {
      return;
    }

    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
  }, [users, isReady]);

  useEffect(() => {
    if (!isReady || typeof window === 'undefined') {
      return;
    }

    if (currentUser) {
      localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify({ id: currentUser.id }));
    } else {
      localStorage.removeItem(SESSION_STORAGE_KEY);
    }
  }, [currentUser, isReady]);

  const register = ({ nombre, fechaCumpleanos, telefono, email, password }) => {
    const cleanName = sanitizeNameInput(nombre).trim().replace(/\s+/g, ' ');
    const cleanBirthday = sanitizeDigits(fechaCumpleanos, 8);
    const cleanPhone = sanitizeDigits(telefono, 15);
    const cleanEmail = sanitizeEmailInput(email);
    const cleanPassword = password.trim();

    if (!cleanName || !cleanBirthday || !cleanPhone || !cleanEmail || !cleanPassword) {
      return { ok: false, message: 'Completa todos los campos.' };
    }

    if (!NAME_PATTERN.test(cleanName)) {
      return { ok: false, message: 'El nombre solo puede contener letras y espacios.' };
    }

    if (!BIRTHDAY_PATTERN.test(cleanBirthday)) {
      return { ok: false, message: 'La fecha de cumpleanos debe tener 8 numeros (DDMMAAAA).' };
    }

    if (!PHONE_PATTERN.test(cleanPhone)) {
      return { ok: false, message: 'Ingresa un numero telefonico valido.' };
    }

    if (!EMAIL_PATTERN.test(cleanEmail)) {
      return { ok: false, message: 'El email solo admite letras, numeros, puntos y @.' };
    }

    if (cleanPassword.length < 6) {
      return { ok: false, message: 'La contrasena debe tener al menos 6 caracteres.' };
    }

    const emailAlreadyExists = users.some((user) => sanitizeEmailInput(user.email) === cleanEmail);

    if (emailAlreadyExists) {
      return { ok: false, message: 'Este email ya esta registrado.' };
    }

    const newUser = {
      id: `user-${Date.now()}`,
      nombre: cleanName,
      fechaCumpleanos: cleanBirthday,
      telefono: cleanPhone,
      email: cleanEmail,
      password: cleanPassword,
      role: 'paciente'
    };

    setUsers((currentUsers) => [...currentUsers, newUser]);

    return { ok: true, message: 'Cuenta creada correctamente.' };
  };

  const login = ({ email, password }) => {
    const cleanEmail = sanitizeEmailInput(email);
    const cleanPassword = password.trim();

    const matchedUser = users.find(
      (user) => sanitizeEmailInput(user.email) === cleanEmail && user.password === cleanPassword
    );

    if (!matchedUser) {
      return { ok: false, message: 'Credenciales incorrectas.' };
    }

    const sessionUser = {
      id: matchedUser.id,
      nombre: matchedUser.nombre,
      email: matchedUser.email,
      role: matchedUser.role
    };

    setCurrentUser(sessionUser);

    return { ok: true, user: sessionUser };
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const isAuthenticated = Boolean(currentUser);
  const isAdmin = currentUser?.role === 'admin';

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        isAuthenticated,
        isAdmin,
        isReady,
        register,
        login,
        logout,
        demoAdminCredentials: {
          email: DEFAULT_ADMIN_USER.email,
          password: DEFAULT_ADMIN_USER.password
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
