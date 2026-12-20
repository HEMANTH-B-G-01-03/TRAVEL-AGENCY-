import { stopApi } from '../services/stopApi';

export const routeFields = [
  { name: 'name', label: 'Name', type: 'text', required: true },
  { name: 'source', label: 'Source', type: 'text', required: true },
  { name: 'destination', label: 'Destination', type: 'text', required: true },
  { name: 'distanceKm', label: 'Distance (km)', type: 'number', min: 1, required: true },
  { name: 'durationMinutes', label: 'Duration (min)', type: 'number', min: 1, required: true },
  { name: 'baseFare', label: 'Base Fare', type: 'number', min: 0, required: true },
  { name: 'stops', label: 'Stops', type: 'ref', refApi: stopApi, refLabel: (s) => `${s.name}, ${s.city}`, multiple: true },
];

export const routeColumns = [
  { key: 'name', label: 'Name' },
  { key: 'source', label: 'Source' },
  { key: 'destination', label: 'Destination' },
  { key: 'distanceKm', label: 'Distance (km)' },
  { key: 'durationMinutes', label: 'Duration (min)' },
  { key: 'baseFare', label: 'Base Fare', type: 'currency' },
  { key: 'stops', label: 'Stops', type: 'count' },
];

export const routeDefaults = {  };
