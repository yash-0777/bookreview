import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="brand">📚 Book Reviews</Link>
        <div className="nav-links">
          <NavLink to="/" end>Home</NavLink>
          {user ? (
            <>
              <NavLink to="/add-book">Add Book</NavLink>
              <span className="nav-user">Hi, {user.name.split(' ')[0]}</span>
              <button className="link-btn" onClick={() => { logout(); navigate('/'); }}>Logout</button>
            </>
          ) : (
            <>
              <NavLink to="/register">Register</NavLink>
              <NavLink to="/login">Login</NavLink>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
