// Read-only when `onChange` is not passed; clickable stars otherwise
export default function StarRating({ value = 0, onChange, size = '1.2rem' }) {
  const rounded = Math.round(value || 0);
  return (
    <span className="stars" style={{ fontSize: size }} role={onChange ? 'radiogroup' : 'img'} aria-label={`${value || 0} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) =>
        onChange ? (
          <button
            type="button"
            key={i}
            className={`star star-btn ${i <= rounded ? 'on' : ''}`}
            onClick={() => onChange(i)}
            aria-label={`${i} star${i > 1 ? 's' : ''}`}
            aria-checked={i === rounded}
            role="radio"
          >
            ★
          </button>
        ) : (
          <span key={i} className={`star ${i <= rounded ? 'on' : ''}`}>★</span>
        )
      )}
    </span>
  );
}
