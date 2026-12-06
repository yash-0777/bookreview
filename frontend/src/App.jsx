import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext.jsx';
import Navbar from './components/Navbar.jsx';
import Register from './components/Register.jsx';
import Login from './components/Login.jsx';
import BookList from './components/BookList.jsx';
import BookDetails from './components/BookDetails.jsx';
import AddBook from './components/AddBook.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';

function HeroSection() {
  return (
    <header className="hero">
      <div className="hero-inner">
        <h1>Welcome to Book Reviews</h1>
        <p>Discover, review, and share your favorite books with a vibrant community!</p>
        <a href="#featured-books" className="hero-btn">Explore Books ↓</a>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div>📖 Book Reviews &copy; {new Date().getFullYear()}</div>
      <div className="small">Made with <span className="gold">★</span> by Book Lovers</div>
    </footer>
  );
}

function Layout() {
  const { pathname } = useLocation();
  return (
    <div className="app">
      <Navbar />
      {pathname === '/' && <HeroSection />}
      <main className={`container ${pathname === '/' ? 'overlap' : ''}`}>
        <Routes>
          <Route path="/" element={<BookList />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/books/:id" element={<BookDetails />} />
          <Route path="/add-book" element={<ProtectedRoute><AddBook /></ProtectedRoute>} />
          <Route path="*" element={<p className="center muted">Page not found.</p>} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Layout />
      </AuthProvider>
    </BrowserRouter>
  );
}
