import { Link } from "react-router-dom";

// Demo book data
const books = [
  {
    id: 1,
    title: "Atomic Habits",
    author: "James Clear",
    cover:
      "https://images-na.ssl-images-amazon.com/images/I/51-uspgqWIL._SX329_BO1,204,203,200_.jpg",
    description: "A guide to building good habits and breaking bad ones.",
  },
  {
    id: 2,
    title: "The Alchemist",
    author: "Paulo Coelho",
    cover:
      "https://images-na.ssl-images-amazon.com/images/I/51Z0nLAfLmL._SX331_BO1,204,203,200_.jpg",
    description: "A magical story about following your dreams.",
  },
  {
    id: 3,
    title: "Deep Work",
    author: "Cal Newport",
    cover:
      "https://images-na.ssl-images-amazon.com/images/I/41bWcNdTGmL._SX329_BO1,204,203,200_.jpg",
    description: "Rules for focused success in a distracted world.",
  },
];

export default function BookList() {
  return (
    <div>
      <h2 style={{ color: "#6366f1", fontWeight: 700, marginBottom: 24 }}>
        Featured Books
      </h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: 24,
        }}
      >
        {books.map((book) => (
          <div
            key={book.id}
            style={{
              background: "#f3f4f6",
              borderRadius: 12,
              boxShadow: "0 2px 8px rgba(99,102,241,0.08)",
              padding: 16,
              textAlign: "center",
              transition: "transform 0.2s",
            }}
          >
            <img
              src={book.cover}
              alt={book.title}
              style={{
                width: "120px",
                height: "180px",
                objectFit: "cover",
                borderRadius: 8,
                marginBottom: 12,
                boxShadow: "0 2px 8px rgba(99,102,241,0.12)",
              }}
            />
            <h3 style={{ color: "#6366f1", fontWeight: 600 }}>{book.title}</h3>
            <p style={{ fontStyle: "italic", color: "#64748b" }}>
              {book.author}
            </p>
            <p style={{ fontSize: 14, color: "#334155", marginBottom: 12 }}>
              {book.description}
            </p>
            <Link
              to={`/books/${book.id}`}
              style={{
                background: "#6366f1",
                color: "#fff",
                padding: "8px 16px",
                borderRadius: 8,
                textDecoration: "none",
                fontWeight: 500,
                fontSize: "1rem",
                boxShadow: "0 2px 8px rgba(99,102,241,0.08)",
                transition: "background 0.2s",
              }}
            >
              View Details
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}