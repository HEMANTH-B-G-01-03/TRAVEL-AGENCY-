import { passengerApi } from '../services/passengerApi';
import { scheduleApi } from '../services/scheduleApi';

export const feedbackFields = [
  { name: 'schedule', label: 'Schedule', type: 'ref', refApi: scheduleApi, refLabel: (s) => `${s.route?.name || 'Trip'} - ${new Date(s.departureTime).toLocaleString()}`, required: true },
  { name: 'passenger', label: 'Passenger', type: 'ref', refApi: passengerApi, refLabel: (p) => `${p.name} (${p.phone || 'no phone'})`, required: true },
  { name: 'rating', label: 'Rating', type: 'number', min: 1, max: 5, required: true },
  { name: 'comment', label: 'Comment', type: 'text' },
];

export const feedbackColumns = [
  { key: 'schedule.departureTime', label: 'Schedule', type: 'datetime' },
  { key: 'passenger.name', label: 'Passenger' },
  { key: 'rating', label: 'Rating' },
  { key: 'comment', label: 'Comment' },
];

export const feedbackDefaults = {  };
