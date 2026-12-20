import { busApi } from '../services/busApi';

export const driverFields = [
  { name: 'name', label: 'Name', type: 'text', required: true },
  { name: 'licenseNumber', label: 'License no.', type: 'text', required: true },
  { name: 'phone', label: 'Phone', type: 'tel', required: true },
  { name: 'email', label: 'Email', type: 'email' },
  { name: 'experienceYears', label: 'Experience (years)', type: 'number', min: 0, max: 60 },
  { name: 'status', label: 'Status', type: 'select', options: ['available', 'on_trip', 'off_duty'] },
  { name: 'assignedBus', label: 'Assigned bus', type: 'ref', refApi: busApi, refLabel: (b) => `${b.registrationNumber} (${b.model})` },
];

export const driverColumns = [
  { key: 'name', label: 'Name' },
  { key: 'licenseNumber', label: 'License no.' },
  { key: 'phone', label: 'Phone' },
  { key: 'email', label: 'Email' },
  { key: 'experienceYears', label: 'Experience (years)' },
  { key: 'status', label: 'Status', type: 'badge' },
  { key: 'assignedBus.registrationNumber', label: 'Assigned bus' },
];

export const driverDefaults = { status: 'available' };
