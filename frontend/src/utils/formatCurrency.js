import { TAX_PERCENT } from './constants';

const formatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 2,
});

export const formatCurrency = (value) =>
  value === undefined || value === null || value === '' ? '-' : formatter.format(Number(value));

// Mirrors the backend fare calculator so the UI can preview the total.
export const estimateTotal = (fare, seatCount, taxPercent = TAX_PERCENT) =>
  Math.round(fare * seatCount * (1 + taxPercent / 100) * 100) / 100;
