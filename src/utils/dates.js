const DATE_REGEX = /(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{2,4})/g;
const YEAR_FIRST_REGEX = /(\d{4})[\/\-.](\d{1,2})[\/\-.](\d{1,2})/g;

function isValidDateParts(year, month, day) {
  if (year < 1900 || year > 2100) return false;
  if (month < 1 || month > 12) return false;
  if (day < 1 || day > 31) return false;
  const date = new Date(Date.UTC(year, month - 1, day));
  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
}

export function formatDateDisplay(value) {
  if (!value) return '';
  if (typeof value === 'string') return value;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  return date.toISOString().slice(0, 10);
}

export function parseDateFromText(text) {
  if (!text) return '';
  const candidates = [];

  let match;
  while ((match = DATE_REGEX.exec(text)) !== null) {
    let day = parseInt(match[1], 10);
    let month = parseInt(match[2], 10);
    let year = parseInt(match[3], 10);
    if (year < 100) {
      year += year >= 70 ? 1900 : 2000;
    }
    if (isValidDateParts(year, month, day)) {
      candidates.push({ year, month, day });
    }
  }

  while ((match = YEAR_FIRST_REGEX.exec(text)) !== null) {
    let year = parseInt(match[1], 10);
    let month = parseInt(match[2], 10);
    let day = parseInt(match[3], 10);
    if (isValidDateParts(year, month, day)) {
      candidates.push({ year, month, day });
    }
  }

  if (!candidates.length) return '';

  const selected = candidates[0];
  const mm = String(selected.month).padStart(2, '0');
  const dd = String(selected.day).padStart(2, '0');
  return `${selected.year}-${mm}-${dd}`;
}

export function normalizeDateInput(value) {
  if (!value) return '';
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return value;
  }
  return parseDateFromText(value);
}
