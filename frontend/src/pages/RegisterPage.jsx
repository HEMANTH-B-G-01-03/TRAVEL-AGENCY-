import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Alert from '../components/common/Alert';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import { useAuth } from '../hooks/useAuth';
import { isEmail, isPhone } from '../utils/validators';

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '' });
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);
  const set = (key) => (value) => setForm((f) => ({ ...f, [key]: value }));

  const submit = async (e) => {
    e.preventDefault();
    if (form.name.trim().length < 2) return setError('Enter your full name');
    if (!isEmail(form.email)) return setError('Enter a valid email address');
    if (form.phone && !isPhone(form.phone)) return setError('Enter a valid phone number');
    if (form.password.length < 6) return setError('Password needs at least 6 characters');
    setBusy(true);
    setError(null);
    try {
      await register({ ...form, phone: form.phone || undefined });
      navigate('/', { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
    return undefined;
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1>Create your account</h1>
        {error && <Alert type="error">{error}</Alert>}
        <form onSubmit={submit} noValidate>
          <Input label="Full name" value={form.name} onChange={set('name')} required />
          <Input label="Email" type="email" autoComplete="email" value={form.email} onChange={set('email')} required />
          <Input label="Phone" type="tel" value={form.phone} onChange={set('phone')} />
          <Input label="Password" type="password" autoComplete="new-password" value={form.password} onChange={set('password')} hint="At least 6 characters" required />
          <Button type="submit" loading={busy}>Create account</Button>
        </form>
        <p className="muted" style={{ marginTop: '1rem' }}>
          Already registered? <Link to="/login">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
