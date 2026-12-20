import { useId } from 'react';

const humanize = (value) => {
  const text = String(value).replace(/_/g, ' ');
  return text.charAt(0).toUpperCase() + text.slice(1);
};

const normalize = (options) =>
  options.map((o) => (typeof o === 'object' ? o : { value: o, label: humanize(o) }));

export default function Select({
  label, options = [], error, required, multiple = false, placeholder = 'Select...', onChange, value, className = '', ...rest
}) {
  const id = useId();
  const handleChange = (e) =>
    onChange && onChange(multiple ? Array.from(e.target.selectedOptions, (o) => o.value) : e.target.value);

  return (
    <div className={`field ${error ? 'field-error' : ''} ${className}`.trim()}>
      {label && (
        <label htmlFor={id}>
          {label}
          {required && <span className="req" aria-hidden="true"> *</span>}
        </label>
      )}
      <select id={id} multiple={multiple} value={value} onChange={handleChange} aria-invalid={Boolean(error)} {...rest}>
        {!multiple && <option value="">{placeholder}</option>}
        {normalize(options).map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
      {multiple && <small className="hint">Hold Ctrl or Cmd to select several</small>}
      {error && <small className="error-text">{error}</small>}
    </div>
  );
}
