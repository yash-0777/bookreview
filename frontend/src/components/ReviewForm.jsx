import { useState } from 'react';
import API, { errMsg } from '../api.js';
import StarRating from './StarRating.jsx';

// Creates a review, or edits `existing` when provided
export default function ReviewForm({ bookId, existing, onSaved, onCancel }) {
  const [rating, setRating] = useState(existing?.rating || 0);
  const [comment, setComment] = useState(existing?.comment || '');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!rating) return setError('Please choose a star rating');
    setError('');
    setBusy(true);
    try {
      if (existing) await API.put(`/reviews/${existing._id}`, { rating, comment });
      else await API.post('/reviews', { bookId, rating, comment });
      onSaved();
    } catch (err) {
      setError(errMsg(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="review-form">
      <h4>{existing ? 'Edit your review' : 'Write a review'}</h4>
      {error && <div className="alert" role="alert">{error}</div>}
      <StarRating value={rating} onChange={setRating} size="1.8rem" />
      <textarea rows={3} placeholder="What did you think? (optional)" value={comment} onChange={(e) => setComment(e.target.value)} maxLength={2000} />
      <div className="row">
        <button type="submit" className="btn btn-sm" disabled={busy}>{busy ? 'Saving…' : existing ? 'Save changes' : 'Post review'}</button>
        {existing && <button type="button" className="btn btn-sm btn-outline" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  );
}
