import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { errMsg } from '../api.js';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      await register(form.name, form.email, form.password);
      navigate('/', { replace: true });
    } catch (err) {
      setError(errMsg(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="form-page">
      <h2 className="page-title">Create Your Account</h2>
      <form onSubmit={handleSubmit} className="card form">
        {error && <div className="alert" role="alert">{error}</div>}
        <input type="text" name="name" placeholder="Full Name" value={form.name} onChange={handleChange} required maxLength={60} autoComplete="name" />
        <input type="email" name="email" placeholder="Email" value={form.email} onChange={handleChange} required autoComplete="email" />
        <input type="password" name="password" placeholder="Password (min 6 characters)" value={form.password} onChange={handleChange} required minLength={6} autoComplete="new-password" />
        <button type="submit" className="btn" disabled={busy}>{busy ? 'Creating account…' : 'Register'}</button>
        <p className="muted center">Already registered? <Link to="/login">Login</Link></p>
      </form>
    </div>
  );
}
