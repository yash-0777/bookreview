import { Link, useLocation } from "react-router-dom";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/register", label: "Register" },
  { to: "/login", label: "Login" },
];

export default function Navbar() {
  const location = useLocation();

  return (
    <nav
      style={{
        background: "#6366f1",
        padding: "16px 0",
        boxShadow: "0 2px 12px rgba(99,102,241,0.08)",
        borderRadius: "0 0 24px 24px",
        marginBottom: "0px",
      }}
    >
      <div
        style={{
          maxWidth: "900px",
          margin: "0 auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Link to="/" style={{ textDecoration: "none" }}>
          <span
            style={{
              fontWeight: 700,
              fontSize: "1.5rem",
              color: "#fff",
              letterSpacing: "2px",
              display: "flex",
              alignItems: "center",
            }}
          >
            <img
              src="https://img.icons8.com/ios-filled/40/ffffff/open-book--v2.png"
              alt="Book"
              style={{ marginRight: 8 }}
            />
            Book Reviews
          </span>
        </Link>
        <div>
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              style={{
                color: location.pathname === link.to ? "#fbbf24" : "#fff",
                fontWeight: 500,
                margin: "0 16px",
                textDecoration: "none",
                fontSize: "1.1rem",
                transition: "color 0.2s",
              }}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}