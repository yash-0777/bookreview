import { useState } from 'react';

// Book cover with a styled fallback when the image is missing or fails to load
export default function Cover({ book, className = '' }) {
  const [failed, setFailed] = useState(false);
  if (!book.coverUrl || failed) {
    return (
      <div className={`cover cover-fallback ${className}`} aria-label={book.title}>
        <span>{book.title}</span>
      </div>
    );
  }
  return <img className={`cover ${className}`} src={book.coverUrl} alt={book.title} loading="lazy" onError={() => setFailed(true)} />;
}
