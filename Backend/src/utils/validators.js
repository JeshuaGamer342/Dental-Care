const EMAIL_PATTERN = /^[a-z0-9._]+@[a-z0-9.]+$/i;
const NAME_PATTERN = /^[A-Za-zÁÉÍÓÚáéíóúÑñ ]+$/;
const DIGITS_PATTERN = /^\d+$/;
const DATE_YMD_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

const sanitizeName = (value = '') => value.replace(/[^A-Za-zÁÉÍÓÚáéíóúÑñ ]/g, '').trim().replace(/\s+/g, ' ');
const sanitizeEmail = (value = '') => value.trim().toLowerCase().replace(/[^a-z0-9.@_]/g, '');
const sanitizeDigits = (value = '', maxLength = Number.POSITIVE_INFINITY) => value.replace(/\D/g, '').slice(0, maxLength);

const parseBirthday = (value = '') => {
  const cleanDateValue = String(value || '').trim();

  if (DATE_YMD_PATTERN.test(cleanDateValue)) {
    const [year, month, day] = cleanDateValue.split('-').map(Number);
    const date = new Date(`${cleanDateValue}T00:00:00`);

    const isValidDate = (
      date.getFullYear() === year
      && date.getMonth() + 1 === month
      && date.getDate() === day
    );

    if (isValidDate) {
      return cleanDateValue;
    }
  }

  const cleanValue = sanitizeDigits(value, 8);

  if (!DIGITS_PATTERN.test(cleanValue) || cleanValue.length !== 8) {
    return null;
  }

  const day = cleanValue.slice(0, 2);
  const month = cleanValue.slice(2, 4);
  const year = cleanValue.slice(4, 8);

  return `${year}-${month}-${day}`;
};

const isValidDateYMD = (dateValue) => {
  if (!dateValue) {
    return false;
  }

  const [year, month, day] = dateValue.split('-').map(Number);

  if (!year || !month || !day) {
    return false;
  }

  const date = new Date(`${dateValue}T00:00:00`);

  return (
    date.getFullYear() === year
    && date.getMonth() + 1 === month
    && date.getDate() === day
  );
};

const isDateNotFutureYMD = (dateValue) => {
  if (!isValidDateYMD(dateValue)) {
    return false;
  }

  const date = new Date(`${dateValue}T00:00:00`);
  const now = new Date();
  const todayDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  return date <= todayDate;
};

const isBirthdayWithinMaxAge = (dateValue, maxYears = 100) => {
  if (!isValidDateYMD(dateValue)) {
    return false;
  }

  const birthdayDate = new Date(`${dateValue}T00:00:00`);
  const now = new Date();
  const todayDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const oldestAllowedDate = new Date(todayDate);
  oldestAllowedDate.setFullYear(oldestAllowedDate.getFullYear() - maxYears);

  return birthdayDate >= oldestAllowedDate && birthdayDate <= todayDate;
};

module.exports = {
  EMAIL_PATTERN,
  NAME_PATTERN,
  DIGITS_PATTERN,
  sanitizeName,
  sanitizeEmail,
  sanitizeDigits,
  parseBirthday,
  isValidDateYMD,
  isDateNotFutureYMD,
  isBirthdayWithinMaxAge
};
