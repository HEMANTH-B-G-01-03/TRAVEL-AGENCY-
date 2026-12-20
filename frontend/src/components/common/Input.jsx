import { useId } from 'react';

export default function Input({ label, error, hint, required, onChange, className = '', ...rest }) {
  const id = useId();
  return (
    <div className={`field ${error ? 'field-error' : ''} ${className}`.trim()}>
      {label && (
        <label htmlFor={id}>
          {label}
          {required && <span className="req" aria-hidden="true"> *</span>}
        </label>
      )}
      <input
        id={id}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        onChange={(e) => onChange && onChange(e.target.value)}
        {...rest}
      />
      {hint && !error && <small className="hint">{hint}</small>}
      {error && <small id={`${id}-error`} className="error-text">{error}</small>}
    </div>
  );
}
