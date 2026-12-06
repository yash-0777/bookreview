import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { errMsg } from '../api.js';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      await login(form.email, form.password);
      navigate(location.state?.from || '/', { replace: true });
    } catch (err) {
      setError(errMsg(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="form-page">
      <h2 className="page-title">Login to Your Account</h2>
      <form onSubmit={handleSubmit} className="card form">
        {error && <div className="alert" role="alert">{error}</div>}
        <input type="email" name="email" placeholder="Email" value={form.email} onChange={handleChange} required autoComplete="email" />
        <input type="password" name="password" placeholder="Password" value={form.password} onChange={handleChange} required autoComplete="current-password" />
        <button type="submit" className="btn" disabled={busy}>{busy ? 'Logging in…' : 'Login'}</button>
        <p className="muted center">No account? <Link to="/register">Register</Link></p>
      </form>
    </div>
  );
}
