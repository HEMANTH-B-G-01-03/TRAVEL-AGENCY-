import { bookingApi } from '../services/bookingApi';

export const paymentFields = [
  { name: 'booking', label: 'Booking', type: 'ref', refApi: bookingApi, refLabel: (b) => `${b.bookingCode} - ${b.totalFare}`, required: true },
  { name: 'amount', label: 'Amount', type: 'number', min: 0, required: true },
  { name: 'method', label: 'Method', type: 'select', options: ['card', 'upi', 'cash', 'netbanking'], required: true },
  { name: 'status', label: 'Status', type: 'select', options: ['pending', 'paid', 'failed', 'refunded'] },
];

export const paymentColumns = [
  { key: 'booking.bookingCode', label: 'Booking' },
  { key: 'amount', label: 'Amount', type: 'currency' },
  { key: 'method', label: 'Method' },
  { key: 'status', label: 'Status', type: 'badge' },
  { key: 'transactionId', label: 'Transaction ID' },
];

export const paymentDefaults = { status: 'pending' };
