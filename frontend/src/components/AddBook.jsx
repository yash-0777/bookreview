import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API, { errMsg } from '../api.js';

export default function AddBook() {
  const [form, setForm] = useState({ title: '', author: '', genre: '', year: '', coverUrl: '', description: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      const { data } = await API.post('/books', form);
      navigate(`/books/${data._id}`);
    } catch (err) {
      setError(errMsg(err));
      setBusy(false);
    }
  }

  return (
    <div className="form-page wide">
      <h2 className="page-title">Add a Book</h2>
      <form onSubmit={handleSubmit} className="card form">
        {error && <div className="alert" role="alert">{error}</div>}
        <input name="title" placeholder="Title *" value={form.title} onChange={handleChange} required maxLength={200} />
        <input name="author" placeholder="Author *" value={form.author} onChange={handleChange} required maxLength={120} />
        <div className="row">
          <input name="genre" placeholder="Genre (e.g. Fiction)" value={form.genre} onChange={handleChange} maxLength={60} />
          <input name="year" type="number" placeholder="Year" value={form.year} onChange={handleChange} min={0} max={3000} />
        </div>
        <input name="coverUrl" type="url" placeholder="Cover image URL (optional)" value={form.coverUrl} onChange={handleChange} />
        <textarea name="description" rows={4} placeholder="Short description" value={form.description} onChange={handleChange} maxLength={2000} />
        <button type="submit" className="btn" disabled={busy}>{busy ? 'Saving…' : 'Add Book'}</button>
      </form>
    </div>
  );
}
