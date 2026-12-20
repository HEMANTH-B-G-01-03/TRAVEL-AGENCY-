export const busFields = [
  { name: 'registrationNumber', label: 'Registration no.', type: 'text', required: true },
  { name: 'model', label: 'Model', type: 'text', required: true },
  { name: 'capacity', label: 'Capacity', type: 'number', min: 1, max: 80, required: true },
  { name: 'type', label: 'Type', type: 'select', options: ['AC', 'NonAC', 'Sleeper', 'Luxury'], required: true },
  { name: 'status', label: 'Status', type: 'select', options: ['active', 'maintenance', 'retired'] },
  { name: 'manufactureYear', label: 'Manufacture Year', type: 'number', min: 1990, max: 2100 },
];

export const busColumns = [
  { key: 'registrationNumber', label: 'Registration no.' },
  { key: 'model', label: 'Model' },
  { key: 'capacity', label: 'Capacity' },
  { key: 'type', label: 'Type' },
  { key: 'status', label: 'Status', type: 'badge' },
  { key: 'manufactureYear', label: 'Manufacture Year' },
];

export const busDefaults = { status: 'active' };
