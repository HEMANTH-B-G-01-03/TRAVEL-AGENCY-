import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Alert from '../components/common/Alert';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import { useAuth } from '../hooks/useAuth';
import { isEmail } from '../utils/validators';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (!isEmail(form.email)) return setError('Enter a valid email address');
    setBusy(true);
    setError(null);
    try {
      await login(form);
      navigate(location.state?.from || '/', { replace: true });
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
        <h1>Sign in to BusGo</h1>
        <p className="muted">Book a seat or run the depot.</p>
        {error && <Alert type="error">{error}</Alert>}
        <form onSubmit={submit} noValidate>
          <Input label="Email" type="email" autoComplete="email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} required />
          <Input label="Password" type="password" autoComplete="current-password" value={form.password} onChange={(v) => setForm({ ...form, password: v })} required />
          <Button type="submit" loading={busy}>Sign in</Button>
        </form>
        <p className="muted" style={{ marginTop: '1rem' }}>
          New here? <Link to="/register">Create an account</Link>
        </p>
      </div>
    </div>
  );
}
