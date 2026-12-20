import { useEffect, useMemo, useState } from 'react';
import Alert from './Alert';
import Button from './Button';
import Input from './Input';
import Select from './Select';
import { toInputDate, toInputDateTime } from '../../utils/formatDate';
import { validateFields } from '../../utils/validators';

const idOf = (v) => (v && typeof v === 'object' ? v._id : v);

const toFormValues = (fields, source = {}) =>
  fields.reduce((acc, f) => {
    const v = source[f.name];
    if (f.type === 'ref') acc[f.name] = f.multiple ? (v || []).map(idOf) : idOf(v) || '';
    else if (f.type === 'datetime') acc[f.name] = toInputDateTime(v);
    else if (f.type === 'date') acc[f.name] = toInputDate(v);
    else if (f.type === 'numbers') acc[f.name] = Array.isArray(v) ? v.join(', ') : '';
    else acc[f.name] = v ?? '';
    return acc;
  }, {});

const toPayload = (fields, values) =>
  fields.reduce((acc, f) => {
    const v = values[f.name];
    if (f.multiple) {
      acc[f.name] = v;
      return acc;
    }
    if (v === '' || v === undefined || v === null) return acc;
    switch (f.type) {
      case 'number': acc[f.name] = Number(v); break;
      case 'date':
      case 'datetime': acc[f.name] = new Date(v).toISOString(); break;
      case 'numbers': acc[f.name] = String(v).split(',').map((s) => Number(s.trim())).filter((n) => !Number.isNaN(n)); break;
      default: acc[f.name] = typeof v === 'string' ? v.trim() : v;
    }
    return acc;
  }, {});

const INPUT_TYPES = { datetime: 'datetime-local', numbers: 'text' };

export default function ResourceForm({ fields, initialValues, onSubmit, submitting, submitLabel = 'Save', onCancel }) {
  const [values, setValues] = useState(() => toFormValues(fields, initialValues));
  const [errors, setErrors] = useState({});
  const [options, setOptions] = useState({});
  const [loadError, setLoadError] = useState(null);

  useEffect(() => {
    setValues(toFormValues(fields, initialValues));
  }, [fields, initialValues]);

  const refFields = useMemo(() => fields.filter((f) => f.type === 'ref'), [fields]);

  useEffect(() => {
    let cancelled = false;
    Promise.all(
      refFields.map((f) =>
        f.refApi.list({ limit: 100 }).then((res) => [
          f.name,
          res.items.map((item) => ({ value: item._id, label: f.refLabel ? f.refLabel(item) : item.name || item._id })),
        ])
      )
    )
      .then((entries) => !cancelled && setOptions(Object.fromEntries(entries)))
      .catch((err) => !cancelled && setLoadError(err.message));
    return () => { cancelled = true; };
  }, [refFields]);

  const setValue = (name, value) => {
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = validateFields(fields, values);
    setErrors(found);
    if (Object.keys(found).length) return;
    onSubmit(toPayload(fields, values));
  };

  return (
    <form className="resource-form" onSubmit={handleSubmit} noValidate>
      {loadError && <Alert type="error">{loadError}</Alert>}
      <div className="form-grid">
        {fields.map((f) =>
          f.type === 'select' || f.type === 'ref' ? (
            <Select
              key={f.name}
              label={f.label}
              required={f.required}
              multiple={f.multiple}
              options={f.type === 'ref' ? options[f.name] || [] : f.options}
              value={values[f.name]}
              error={errors[f.name]}
              onChange={(v) => setValue(f.name, v)}
            />
          ) : (
            <Input
              key={f.name}
              label={f.label}
              required={f.required}
              type={INPUT_TYPES[f.type] || f.type}
              min={f.min}
              max={f.max}
              placeholder={f.placeholder}
              value={values[f.name]}
              error={errors[f.name]}
              onChange={(v) => setValue(f.name, v)}
            />
          )
        )}
      </div>
      <div className="form-actions">
        <Button variant="ghost" onClick={onCancel}>Cancel</Button>
        <Button type="submit" loading={submitting}>{submitLabel}</Button>
      </div>
    </form>
  );
}
