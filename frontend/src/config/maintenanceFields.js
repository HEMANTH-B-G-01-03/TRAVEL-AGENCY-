import { busApi } from '../services/busApi';

export const maintenanceFields = [
  { name: 'bus', label: 'Bus', type: 'ref', refApi: busApi, refLabel: (b) => `${b.registrationNumber} (${b.model})`, required: true },
  { name: 'description', label: 'Description', type: 'text', required: true },
  { name: 'cost', label: 'Cost', type: 'number', min: 0 },
  { name: 'serviceDate', label: 'Service Date', type: 'date', required: true },
  { name: 'nextServiceDate', label: 'Next Service Date', type: 'date' },
  { name: 'status', label: 'Status', type: 'select', options: ['scheduled', 'in_progress', 'done'] },
];

export const maintenanceColumns = [
  { key: 'bus.registrationNumber', label: 'Bus' },
  { key: 'description', label: 'Description' },
  { key: 'cost', label: 'Cost', type: 'currency' },
  { key: 'serviceDate', label: 'Service Date', type: 'date' },
  { key: 'nextServiceDate', label: 'Next Service Date', type: 'date' },
  { key: 'status', label: 'Status', type: 'badge' },
];

export const maintenanceDefaults = { status: 'scheduled' };
