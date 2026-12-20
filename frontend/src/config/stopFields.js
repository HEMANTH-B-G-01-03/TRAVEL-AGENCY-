export const stopFields = [
  { name: 'name', label: 'Name', type: 'text', required: true },
  { name: 'city', label: 'City', type: 'text', required: true },
  { name: 'latitude', label: 'Latitude', type: 'number', min: -90, max: 90 },
  { name: 'longitude', label: 'Longitude', type: 'number', min: -180, max: 180 },
  { name: 'landmark', label: 'Landmark', type: 'text' },
];

export const stopColumns = [
  { key: 'name', label: 'Name' },
  { key: 'city', label: 'City' },
  { key: 'latitude', label: 'Latitude' },
  { key: 'longitude', label: 'Longitude' },
  { key: 'landmark', label: 'Landmark' },
];

export const stopDefaults = {  };
