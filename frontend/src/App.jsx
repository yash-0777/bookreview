import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Register from "./components/Register.jsx";
import Login from "./components/Login.jsx";
import BookList from "./components/BookList.jsx";
import BookDetails from "./components/BookDetails.jsx";

// Example hero image URL
const heroImage =
  "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=1200&q=80";

// Decorative SVG wave for hero section
function HeroWave() {
  return (
    <svg
      viewBox="0 0 1440 120"
      style={{ display: "block", width: "100%", height: "80px", marginTop: "-5px" }}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        fill="#fff"
        fillOpacity="1"
        d="M0,32L48,37.3C96,43,192,53,288,69.3C384,85,480,107,576,117.3C672,128,768,128,864,117.3C960,107,1056,85,1152,74.7C1248,64,1344,64,1392,64L1440,64L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z"
      ></path>
    </svg>
  );
}

function Footer() {
  return (
    <footer
      style={{
        background: "linear-gradient(90deg, #6366f1 60%, #818cf8 100%)",
        color: "#fff",
        textAlign: "center",
        padding: "24px 0 12px 0",
        marginTop: "40px",
        borderRadius: "0 0 24px 24px",
        boxShadow: "0 -2px 12px rgba(99,102,241,0.08)",
        fontSize: "1.05rem",
      }}
    >
      <div>
        <img
          src="https://img.icons8.com/ios-filled/50/ffffff/open-book--v2.png"
          alt="Book Icon"
          style={{ width: 32, verticalAlign: "middle", marginRight: 8 }}
        />
        <span style={{ fontWeight: 600 }}>
          Book Reviews &copy; {new Date().getFullYear()}
        </span>
      </div>
      <div style={{ fontSize: 15, marginTop: 6 }}>
        Made with <span style={{ color: "#fbbf24" }}>★</span> by Book Lovers
      </div>
      <div style={{ marginTop: 8 }}>
        <a
          href="https://github.com/"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            color: "#fff",
            textDecoration: "underline",
            fontWeight: 500,
            fontSize: "0.95rem",
            opacity: 0.8,
          }}
        >
          Visit our GitHub
        </a>
      </div>
    </footer>
  );
}

function HeroSection() {
  return (
    <div
      style={{
        width: "100%",
        minHeight: "340px",
        background: "linear-gradient(135deg, #6366f1 0%, #818cf8 100%)",
        position: "relative",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        overflow: "hidden",
      }}
    >
      <img
        src={heroImage}
        alt="Bookshelf"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          opacity: 0.22,
          zIndex: 0,
        }}
      />
      <div
        style={{
          position: "relative",
          zIndex: 1,
          textAlign: "center",
          color: "#fff",
          padding: "40px 0 0 0",
        }}
      >
        <img
          src="https://img.icons8.com/color/96/000000/books.png"
          alt="Books"
          style={{ marginBottom: 16, filter: "drop-shadow(0 2px 8px #6366f1)" }}
        />
        <h1
          style={{
            fontSize: "2.8rem",
            fontWeight: 800,
            letterSpacing: "2px",
            marginBottom: 12,
            textShadow: "0 2px 16px #6366f1",
          }}
        >
          Welcome to Book Reviews
        </h1>
        <p
          style={{
            fontSize: "1.25rem",
            fontWeight: 500,
            marginBottom: 18,
            opacity: 0.95,
            textShadow: "0 1px 8px #6366f1",
          }}
        >
          Discover, review, and share your favorite books with a vibrant community!
        </p>
        <div style={{ marginTop: 18 }}>
          <a
            href="#featured-books"
            style={{
              background: "#fff",
              color: "#6366f1",
              padding: "12px 32px",
              borderRadius: 12,
              fontWeight: 700,
              fontSize: "1.1rem",
              textDecoration: "none",
              boxShadow: "0 2px 12px rgba(99,102,241,0.10)",
              transition: "background 0.2s, color 0.2s",
            }}
          >
            Explore Featured Books ↓
          </a>
        </div>
      </div>
      <HeroWave />
    </div>
  );
}

function App() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #f8fafc 0%, #e0e7ff 100%)",
        fontFamily: "Segoe UI, Arial, sans-serif",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <BrowserRouter>
        <Navbar />
        <HeroSection />
        <div
          id="featured-books"
          className="p-4"
          style={{
            maxWidth: "1000px",
            margin: "0 auto",
            background: "rgba(255,255,255,0.97)",
            borderRadius: "18px",
            boxShadow: "0 4px 24px rgba(99,102,241,0.08)",
            padding: "40px 32px",
            flex: 1,
            marginTop: "-40px",
            position: "relative",
            zIndex: 2,
          }}
        >
          <Routes>
            <Route path="/" element={<BookList />} />
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />
            <Route path="/books/:id" element={<BookDetails />} />
          </Routes>
        </div>
        <Footer />
      </BrowserRouter>
    </div>
  );
}

export default App;
