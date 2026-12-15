export const sanitizeAmountInput = (value: string): string => {
  const normalized = value.replace(',', '.').replace(/[^0-9.]/g, '');
  const [integerPart, ...fractionParts] = normalized.split('.');

  if (fractionParts.length === 0) {
    return integerPart;
  }

  const fractionPart = fractionParts.join('').slice(0, 2);
  return `${integerPart}.${fractionPart}`;
};

export const parseAmount = (value: string): number | null => {
  const normalized = value.trim().replace(',', '.');

  if (!normalized) {
    return null;
  }

  const amount = Number(normalized);

  if (!Number.isFinite(amount) || amount <= 0) {
    return null;
  }

  return Math.round(amount * 100) / 100;
};
