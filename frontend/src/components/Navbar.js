import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          Course Platform
        </Link>
        <div className="navbar-links">
          {!user ? (
            <>
              <Link to="/admin/login" className="navbar-link">Admin Login</Link>
              <Link to="/student/register" className="navbar-link">Student Register</Link>
              <Link to="/student/login" className="navbar-link">Student Login</Link>
            </>
          ) : (
            <>
              <span className="navbar-user">Welcome, {user.name} ({user.role})</span>
              {user.role === 'admin' && (
                <Link to="/admin/dashboard" className="navbar-link">Dashboard</Link>
              )}
              {user.role === 'student' && (
                <Link to="/student/dashboard" className="navbar-link">Dashboard</Link>
              )}
              <button onClick={handleLogout} className="navbar-link btn-logout">
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

