import { useParams, Link } from "react-router-dom";

// Demo book data (same as BookList)
const books = [
  {
    id: 1,
    title: "Atomic Habits",
    author: "James Clear",
    cover:
      "https://images-na.ssl-images-amazon.com/images/I/51-uspgqWIL._SX329_BO1,204,203,200_.jpg",
    description: "A guide to building good habits and breaking bad ones.",
    review:
      "Atomic Habits is a practical and insightful book that helps readers understand the science of habits and how to make lasting changes.",
    rating: 4.8,
    genre: "Self-help",
    year: 2018,
  },
  {
    id: 2,
    title: "The Alchemist",
    author: "Paulo Coelho",
    cover:
      "https://images-na.ssl-images-amazon.com/images/I/51Z0nLAfLmL._SX331_BO1,204,203,200_.jpg",
    description: "A magical story about following your dreams.",
    review:
      "The Alchemist is a beautifully written novel that inspires readers to pursue their dreams and listen to their hearts.",
    rating: 4.7,
    genre: "Fiction",
    year: 1988,
  },
  {
    id: 3,
    title: "Deep Work",
    author: "Cal Newport",
    cover:
      "https://images-na.ssl-images-amazon.com/images/I/41bWcNdTGmL._SX329_BO1,204,203,200_.jpg",
    description: "Rules for focused success in a distracted world.",
    review:
      "Deep Work provides actionable strategies for achieving high levels of productivity and focus in a noisy world.",
    rating: 4.6,
    genre: "Productivity",
    year: 2016,
  },
];

function StarRating({ rating }) {
  const stars = [];
  const rounded = Math.round(rating);
  for (let i = 1; i <= 5; i++) {
    stars.push(
      <span key={i} style={{ color: i <= rounded ? "#fbbf24" : "#d1d5db", fontSize: "1.3rem" }}>
        ★
      </span>
    );
  }
  return <span>{stars}</span>;
}

export default function BookDetails() {
  const { id } = useParams();
  const book = books.find((b) => b.id === Number(id));

  if (!book) {
    return (
      <div style={{ textAlign: "center", marginTop: 40 }}>
        <img
          src="https://img.icons8.com/ios-filled/100/ef4444/book.png"
          alt="Not found"
          style={{ marginBottom: 16 }}
        />
        <h2 style={{ color: "#ef4444" }}>Book not found</h2>
        <Link to="/" style={{ color: "#6366f1", textDecoration: "underline" }}>
          Back to Book List
        </Link>
      </div>
    );
  }

  return (
    <div
      style={{
        maxWidth: 800,
        margin: "0 auto",
        background: "linear-gradient(135deg, #e0e7ff 0%, #f8fafc 100%)",
        borderRadius: 24,
        boxShadow: "0 8px 40px rgba(99,102,241,0.15)",
        padding: "40px 32px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative background shapes */}
      <div
        style={{
          position: "absolute",
          top: -60,
          left: -60,
          width: 180,
          height: 180,
          background: "radial-gradient(circle, #6366f1 60%, transparent 100%)",
          opacity: 0.15,
          borderRadius: "50%",
          zIndex: 0,
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: -60,
          right: -60,
          width: 180,
          height: 180,
          background: "radial-gradient(circle, #818cf8 60%, transparent 100%)",
          opacity: 0.13,
          borderRadius: "50%",
          zIndex: 0,
        }}
      />

      <div style={{ display: "flex", gap: 40, alignItems: "center", flexWrap: "wrap", zIndex: 1, position: "relative" }}>
        <div style={{ flex: "0 0 220px", textAlign: "center" }}>
          <img
            src={book.cover}
            alt={book.title}
            style={{
              width: "200px",
              height: "290px",
              objectFit: "cover",
              borderRadius: 18,
              boxShadow: "0 6px 24px rgba(99,102,241,0.18)",
              marginBottom: 18,
              background: "#f3f4f6",
              border: "4px solid #6366f1",
            }}
          />
          <div style={{ marginTop: 10 }}>
            <StarRating rating={book.rating} />
            <span style={{ marginLeft: 8, color: "#6366f1", fontWeight: 600 }}>
              {book.rating}/5
            </span>
          </div>
        </div>
        <div style={{ flex: 1 }}>
          <h2 style={{
            color: "#6366f1",
            fontWeight: 800,
            fontSize: "2.3rem",
            marginBottom: 10,
            letterSpacing: "1px",
            textShadow: "0 2px 12px #e0e7ff"
          }}>
            {book.title}
          </h2>
          <p style={{
            fontStyle: "italic",
            color: "#64748b",
            fontSize: "1.2rem",
            marginBottom: 10,
            fontWeight: 500
          }}>
            {book.author} <span style={{ color: "#6366f1" }}>•</span> {book.year}
          </p>
          <span
            style={{
              background: "linear-gradient(90deg, #6366f1 60%, #818cf8 100%)",
              color: "#fff",
              borderRadius: 10,
              padding: "6px 18px",
              fontWeight: 600,
              fontSize: "1rem",
              boxShadow: "0 2px 8px rgba(99,102,241,0.10)",
              marginBottom: 16,
              display: "inline-block",
            }}
          >
            {book.genre}
          </span>
          <p style={{
            color: "#334155",
            margin: "18px 0",
            fontSize: "1.13rem",
            lineHeight: 1.6,
            background: "rgba(255,255,255,0.7)",
            borderRadius: 8,
            padding: "10px 16px",
            boxShadow: "0 1px 4px rgba(99,102,241,0.05)"
          }}>
            {book.description}
          </p>
        </div>
      </div>
      <div
        style={{
          background: "linear-gradient(90deg, #e0e7ff 60%, #f8fafc 100%)",
          padding: 28,
          borderRadius: 16,
          boxShadow: "0 2px 12px rgba(99,102,241,0.10)",
          margin: "40px 0 18px 0",
          position: "relative",
          zIndex: 1,
        }}
      >
        <strong style={{ color: "#6366f1", fontSize: "1.18rem" }}>Review:</strong>
        <p style={{ marginTop: 10, color: "#334155", fontSize: "1.09rem", fontWeight: 500 }}>
          {book.review}
        </p>
        <img
          src="https://img.icons8.com/color/48/000000/books.png"
          alt="Books"
          style={{
            position: "absolute",
            top: 18,
            right: 18,
            width: 38,
            opacity: 0.7,
          }}
        />
      </div>
      <Link
        to="/"
        style={{
          background: "linear-gradient(90deg, #6366f1 60%, #818cf8 100%)",
          color: "#fff",
          padding: "14px 32px",
          borderRadius: 12,
          textDecoration: "none",
          fontWeight: 700,
          fontSize: "1.15rem",
          boxShadow: "0 2px 8px rgba(99,102,241,0.08)",
          display: "inline-block",
          marginTop: 8,
          transition: "background 0.2s",
          letterSpacing: "1px",
        }}
      >
        ← Back to Book List
      </Link>
      {/* Decorative bottom bar */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          width: "100%",
          height: 18,
          background: "linear-gradient(90deg, #6366f1 60%, #818cf8 100%)",
          borderRadius: "0 0 24px 24px",
          opacity: 0.18,
        }}
      />
    </div>
  );
}