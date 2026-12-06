import { useCallback, useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import API, { errMsg } from '../api.js';
import { useAuth } from '../context/AuthContext.jsx';
import StarRating from './StarRating.jsx';
import Cover from './Cover.jsx';
import ReviewForm from './ReviewForm.jsx';

export default function BookDetails() {
  const { id } = useParams();
  const { user } = useAuth();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editing, setEditing] = useState(false);

  const load = useCallback(() => {
    return API.get(`/books/${id}`)
      .then((r) => { setBook(r.data); setError(''); })
      .catch((e) => setError(e.response?.status === 404 || e.response?.status === 400 ? 'not-found' : errMsg(e)))
      .finally(() => setLoading(false));
  }, [id]);

  useEffect(() => { setLoading(true); load(); }, [load]);

  async function handleDelete(reviewId) {
    if (!window.confirm('Delete your review?')) return;
    try {
      await API.delete(`/reviews/${reviewId}`);
      await load();
    } catch (e) {
      alert(errMsg(e));
    }
  }

  if (loading) return <p className="muted">Loading…</p>;

  if (error === 'not-found') {
    return (
      <div className="center">
        <h2 className="danger">Book not found</h2>
        <Link to="/" className="link">← Back to Book List</Link>
      </div>
    );
  }
  if (error) return <div className="alert" role="alert">{error}</div>;

  const myReview = user && book.reviews.find((r) => r.userId?._id === user.id);

  return (
    <div className="details">
      <div className="details-top">
        <div className="details-cover">
          <Cover book={book} />
          <div className="rating-row center-row">
            {book.avgRating ? (
              <>
                <StarRating value={book.avgRating} size="1.3rem" />
                <strong className="accent">{book.avgRating}/5</strong>
                <span className="muted small">({book.reviewCount} review{book.reviewCount === 1 ? '' : 's'})</span>
              </>
            ) : (
              <span className="muted">No reviews yet</span>
            )}
          </div>
        </div>
        <div className="details-info">
          <h2>{book.title}</h2>
          <p className="author">{book.author}{book.year ? <> <span className="accent">•</span> {book.year}</> : null}</p>
          {book.genre && <span className="pill">{book.genre}</span>}
          {book.description && <p className="desc-box">{book.description}</p>}
        </div>
      </div>

      <section className="reviews">
        <h3>Reviews</h3>

        {!user && (
          <p className="muted">
            <Link to="/login" state={{ from: `/books/${id}` }} className="link">Login</Link> or <Link to="/register" className="link">register</Link> to review this book.
          </p>
        )}
        {user && !myReview && <div className="card"><ReviewForm bookId={book._id} onSaved={load} /></div>}

        {book.reviews.length === 0 && <p className="muted">Be the first to review this book.</p>}

        {book.reviews.map((r) => {
          const mine = user && r.userId?._id === user.id;
          if (mine && editing) {
            return (
              <div key={r._id} className="card">
                <ReviewForm bookId={book._id} existing={r} onSaved={() => { setEditing(false); load(); }} onCancel={() => setEditing(false)} />
              </div>
            );
          }
          return (
            <div key={r._id} className={`card review ${mine ? 'mine' : ''}`}>
              <div className="review-head">
                <strong>{r.userId?.name || 'Deleted user'}{mine && ' (you)'}</strong>
                <StarRating value={r.rating} size="1rem" />
                <span className="muted small">{new Date(r.createdAt).toLocaleDateString()}</span>
              </div>
              {r.comment && <p>{r.comment}</p>}
              {mine && (
                <div className="row">
                  <button className="btn btn-sm btn-outline" onClick={() => setEditing(true)}>Edit</button>
                  <button className="btn btn-sm btn-danger" onClick={() => handleDelete(r._id)}>Delete</button>
                </div>
              )}
            </div>
          );
        })}
      </section>

      <Link to="/" className="btn">← Back to Book List</Link>
    </div>
  );
}
