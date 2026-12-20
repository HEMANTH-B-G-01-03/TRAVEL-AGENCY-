import { passengerApi } from '../services/passengerApi';
import { scheduleApi } from '../services/scheduleApi';

export const bookingFields = [
  { name: 'schedule', label: 'Schedule', type: 'ref', refApi: scheduleApi, refLabel: (s) => `${s.route?.name || 'Trip'} - ${new Date(s.departureTime).toLocaleString()}`, required: true },
  { name: 'passenger', label: 'Passenger', type: 'ref', refApi: passengerApi, refLabel: (p) => `${p.name} (${p.phone || 'no phone'})`, required: true },
  { name: 'seatNumbers', label: 'Seat numbers', type: 'numbers', placeholder: 'e.g. 1, 2, 3', required: true },
  { name: 'status', label: 'Status', type: 'select', options: ['pending', 'confirmed', 'cancelled'] },
];

export const bookingColumns = [
  { key: 'schedule.departureTime', label: 'Schedule', type: 'datetime' },
  { key: 'passenger.name', label: 'Passenger' },
  { key: 'seatNumbers', label: 'Seat numbers', type: 'joined' },
  { key: 'status', label: 'Status', type: 'badge' },
  { key: 'bookingCode', label: 'Booking Code' },
  { key: 'totalFare', label: 'Total Fare', type: 'currency' },
  { key: 'refundAmount', label: 'Refund Amount', type: 'currency' },
];

export const bookingDefaults = { status: 'pending' };
