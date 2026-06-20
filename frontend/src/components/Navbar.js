import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('darkMode') === 'true';
  });
  const location = useLocation();

  useEffect(() => {
    document.body.setAttribute('data-theme', darkMode ? 'dark' : 'light');
    localStorage.setItem('darkMode', darkMode);
  }, [darkMode]);

  return (
    <nav className="navbar-custom">
      <div className="container d-flex justify-content-between align-items-center py-3">
        <Link className="navbar-brand-custom" to="/">
          <span className="brand-icon">📋</span> TaskFlow
        </Link>
        <div className="d-flex align-items-center gap-3">
          <Link
            to="/"
            className={`nav-link-custom ${location.pathname === '/' ? 'active' : ''}`}
          >
            Dashboard
          </Link>
          <Link
            to="/add"
            className={`nav-link-custom ${location.pathname === '/add' ? 'active' : ''}`}
          >
            + Add Task
          </Link>
          <button
            className="dark-mode-toggle"
            onClick={() => setDarkMode(!darkMode)}
            title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {darkMode ? '☀️' : '🌙'}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
