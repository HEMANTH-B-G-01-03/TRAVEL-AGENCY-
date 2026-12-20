export const isEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
export const isPhone = (value) => /^[0-9+\-\s]{7,15}$/.test(value);

const isEmpty = (value) =>
  value === '' || value === undefined || value === null || (Array.isArray(value) && value.length === 0);

export const validateFields = (fields, values) => {
  const errors = {};
  fields.forEach((field) => {
    const value = values[field.name];
    if (field.required && isEmpty(value)) {
      errors[field.name] = `${field.label} is required`;
      return;
    }
    if (isEmpty(value)) return;
    if (field.type === 'email' && !isEmail(value)) errors[field.name] = 'Enter a valid email address';
    if (field.type === 'tel' && !isPhone(value)) errors[field.name] = 'Enter a valid phone number';
    if (field.type === 'number') {
      const n = Number(value);
      if (Number.isNaN(n)) errors[field.name] = `${field.label} must be a number`;
      else if (field.min !== undefined && n < field.min) errors[field.name] = `Minimum is ${field.min}`;
      else if (field.max !== undefined && n > field.max) errors[field.name] = `Maximum is ${field.max}`;
    }
    if (field.type === 'numbers' && String(value).split(',').some((p) => !/^\d+$/.test(p.trim()))) {
      errors[field.name] = 'Use whole numbers separated by commas';
    }
  });
  return errors;
};
