export const COVERED_ZIP_CODES = [
  '78701', '78702', '78703', '78704', '78705', '78722', '78723', '78727',
  '78730', '78731', '78732', '78733', '78734', '78735', '78738', '78745',
  '78746', '78748', '78749', '78750', '78751', '78756', '78757', '78758',
  '78759', '78613', '78620', '78626', '78628', '78641', '78660', '78664',
  '78665', '78681',
];

export function validateEmail(email: string): boolean {
  const trimmed = email.trim();
  if (!trimmed || trimmed.length > 254) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed);
}

export function validateZipCode(zip: string): boolean {
  return /^\d{5}$/.test(zip.trim());
}

export function isServiceAreaZip(zip: string): boolean {
  const clean = zip.trim();
  if (!validateZipCode(clean)) return false;
  return COVERED_ZIP_CODES.includes(clean) || clean.startsWith('787') || clean.startsWith('786');
}

export function formatUSPhone(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 10);
  if (digits.length === 0) return '';
  if (digits.length <= 3) return `(${digits}`;
  if (digits.length <= 6) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
  return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
}

export function validateUSPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, '');
  return digits.length === 10 || (digits.length === 11 && digits.startsWith('1'));
}

export function generateBookingReference(seedDate = new Date()): string {
  const yy = String(seedDate.getFullYear()).slice(-2);
  const mm = String(seedDate.getMonth() + 1).padStart(2, '0');
  const dd = String(seedDate.getDate()).padStart(2, '0');
  const suffix = String((seedDate.getHours() * 3600 + seedDate.getMinutes() * 60 + seedDate.getSeconds()) % 9000 + 1000);
  return `BH-${yy}${mm}${dd}-${suffix}`;
}
