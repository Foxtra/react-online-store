const LOCAL_LENGTH = 10;

export const PHONE_FORMAT = '+7 (999) 123-45-67';

function getLocalDigits(value: string): string {
  const digits = value.replace(/\D/g, '');
  // Код страны уже подставлен маской («7 (» остаётся, если стереть «+»).
  const hasMaskPrefix = value.startsWith('+7') || value.startsWith('7 (');
  const hasTypedPrefix = /^[78]/.test(digits) && digits.length !== LOCAL_LENGTH;

  return (hasMaskPrefix || hasTypedPrefix ? digits.slice(1) : digits).slice(0, LOCAL_LENGTH);
}

/** Приводит ввод к виду +7 (999) 123-45-67, в том числе для неполного номера. */
export function formatPhone(value: string): string {
  if (!/\d/.test(value)) {
    return '';
  }

  const local = getLocalDigits(value);
  let result = '+7';

  if (local.length > 0) {
    result += ` (${local.slice(0, 3)}`;
  }

  if (local.length > 3) {
    result += `) ${local.slice(3, 6)}`;
  }

  if (local.length > 6) {
    result += `-${local.slice(6, 8)}`;
  }

  if (local.length > 8) {
    result += `-${local.slice(8)}`;
  }

  return result;
}

export function normalizePhone(value: string): string | null {
  const digits = value.replace(/\D/g, '');

  if (digits.length === 11 && (digits.startsWith('7') || digits.startsWith('8'))) {
    return `+7${digits.slice(1)}`;
  }

  if (digits.length === 10) {
    return `+7${digits}`;
  }

  return null;
}

export function isValidPhone(value: string): boolean {
  return normalizePhone(value) !== null;
}

export function isValidAddress(value: string): boolean {
  return value.trim().length > 0;
}
