import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import API, { errMsg } from '../api.js';
import StarRating from './StarRating.jsx';
import Cover from './Cover.jsx';

export default function BookList() {
  const [books, setBooks] = useState([]);
  const [genres, setGenres] = useState([]);
  const [search, setSearch] = useState('');
  const [query, setQuery] = useState(''); // debounced search
  const [genre, setGenre] = useState('');
  const [sort, setSort] = useState('newest');
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    API.get('/books/genres').then((r) => setGenres(r.data)).catch(() => {});
  }, []);

  // Wait a moment after typing before searching
  useEffect(() => {
    const t = setTimeout(() => { setQuery(search.trim()); setPage(1); }, 300);
    return () => clearTimeout(t);
  }, [search]);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError('');
    API.get('/books', { params: { search: query, genre, sort, page, limit: 9 } })
      .then((r) => {
        if (cancelled) return;
        setBooks(r.data.books);
        setPages(r.data.pages);
        setTotal(r.data.total);
      })
      .catch((e) => !cancelled && setError(errMsg(e)))
      .finally(() => !cancelled && setLoading(false));
    return () => { cancelled = true; };
  }, [query, genre, sort, page]);

  return (
    <div id="featured-books">
      <h2 className="page-title">Discover Books</h2>

      <div className="filters">
        <input type="search" placeholder="Search by title or author…" value={search} onChange={(e) => setSearch(e.target.value)} aria-label="Search books" />
        <select value={genre} onChange={(e) => { setGenre(e.target.value); setPage(1); }} aria-label="Filter by genre">
          <option value="">All genres</option>
          {genres.map((g) => <option key={g} value={g}>{g}</option>)}
        </select>
        <select value={sort} onChange={(e) => { setSort(e.target.value); setPage(1); }} aria-label="Sort books">
          <option value="newest">Newest first</option>
          <option value="rating">Top rated</option>
          <option value="title">Title A–Z</option>
        </select>
      </div>

      {error && <div className="alert" role="alert">{error}</div>}
      {loading && <p className="muted">Loading books…</p>}
      {!loading && !error && books.length === 0 && <p className="muted">No books found. Try a different search.</p>}

      <div className="grid">
        {books.map((book) => (
          <div key={book._id} className="card book-card">
            <Cover book={book} />
            <h3>{book.title}</h3>
            <p className="author">{book.author}</p>
            {book.genre && <span className="pill">{book.genre}</span>}
            <div className="rating-row">
              {book.avgRating ? (
                <>
                  <StarRating value={book.avgRating} size="1rem" />
                  <span className="muted small">{book.avgRating} ({book.reviewCount})</span>
                </>
              ) : (
                <span className="muted small">No reviews yet</span>
              )}
            </div>
            <p className="desc">{book.description}</p>
            <Link to={`/books/${book._id}`} className="btn btn-sm">View Details</Link>
          </div>
        ))}
      </div>

      {pages > 1 && (
        <div className="pagination">
          <button className="btn btn-sm btn-outline" disabled={page <= 1} onClick={() => setPage(page - 1)}>← Prev</button>
          <span className="muted">Page {page} of {pages} · {total} books</span>
          <button className="btn btn-sm btn-outline" disabled={page >= pages} onClick={() => setPage(page + 1)}>Next →</button>
        </div>
      )}
    </div>
  );
}
