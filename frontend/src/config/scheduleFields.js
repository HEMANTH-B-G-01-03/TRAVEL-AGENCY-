import { busApi } from '../services/busApi';
import { driverApi } from '../services/driverApi';
import { routeApi } from '../services/routeApi';

export const scheduleFields = [
  { name: 'route', label: 'Route', type: 'ref', refApi: routeApi, refLabel: (r) => `${r.name} (${r.source} to ${r.destination})`, required: true },
  { name: 'bus', label: 'Bus', type: 'ref', refApi: busApi, refLabel: (b) => `${b.registrationNumber} (${b.capacity} seats)`, required: true },
  { name: 'driver', label: 'Driver', type: 'ref', refApi: driverApi, refLabel: (d) => `${d.name} (${d.status})`, required: true },
  { name: 'departureTime', label: 'Departure Time', type: 'datetime', required: true },
  { name: 'arrivalTime', label: 'Arrival Time', type: 'datetime', required: true },
  { name: 'fare', label: 'Fare per seat', type: 'number', min: 0, required: true },
  { name: 'status', label: 'Status', type: 'select', options: ['scheduled', 'running', 'completed', 'cancelled'] },
];

export const scheduleColumns = [
  { key: 'route.name', label: 'Route' },
  { key: 'bus.registrationNumber', label: 'Bus' },
  { key: 'driver.name', label: 'Driver' },
  { key: 'departureTime', label: 'Departure Time', type: 'datetime' },
  { key: 'arrivalTime', label: 'Arrival Time', type: 'datetime' },
  { key: 'fare', label: 'Fare per seat', type: 'currency' },
  { key: 'status', label: 'Status', type: 'badge' },
  { key: 'availableSeats', label: 'Available Seats' },
];

export const scheduleDefaults = { status: 'scheduled' };
