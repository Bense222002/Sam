import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import logo from '../assets/logo2.jpg';

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <header className="header">
      <div className="container">
        <Link to="/" className="logo">
          <img src={logo} alt="SV Performance" className="logo-img" />
        </Link>

        <nav className={`nav-links ${menuOpen ? 'active' : ''}`}>
          <Link
            to="/"
            className={isActive('/') ? 'active' : ''}
            onClick={() => setMenuOpen(false)}
          >
            Home
          </Link>
          <Link
            to="/about"
            className={isActive('/about') ? 'active' : ''}
            onClick={() => setMenuOpen(false)}
          >
            About
          </Link>
          <Link
            to="/schedule"
            className={isActive('/schedule') ? 'active' : ''}
            onClick={() => setMenuOpen(false)}
          >
            Schedule
          </Link>
          <Link
            to="/gallery"
            className={isActive('/gallery') ? 'active' : ''}
            onClick={() => setMenuOpen(false)}
          >
            Gallery
          </Link>
          <Link
            to="/register"
            className={isActive('/register') ? 'active' : ''}
            onClick={() => setMenuOpen(false)}
          >
            Register
          </Link>
        </nav>

        <button
          className="mobile-menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  );
}

export default Header;
