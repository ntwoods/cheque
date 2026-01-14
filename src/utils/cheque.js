export function normalizeChequeNo(rawValue) {
  const digits = String(rawValue || '').replace(/\D/g, '');
  if (!digits) {
    return { valid: false, error: 'Cheque number is required' };
  }
  if (digits.length > 6) {
    return { valid: false, error: 'Cheque number must be at most 6 digits' };
  }
  return { valid: true, padded: digits.padStart(6, '0'), raw: digits };
}
