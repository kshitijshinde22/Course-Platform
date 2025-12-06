import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <div className="home">
      <div className="home-hero">
        <h1>Welcome to Course Platform</h1>
        <p>Your gateway to quality education</p>
        <div className="home-actions">
          <Link to="/admin/login" className="btn btn-primary">Admin Login</Link>
          <Link to="/student/register" className="btn btn-success">Student Register</Link>
          <Link to="/student/login" className="btn btn-secondary">Student Login</Link>
        </div>
      </div>
      <div className="home-features">
        <div className="feature-card">
          <h3>For Admins</h3>
          <p>Manage courses, add new content, and track your platform</p>
        </div>
        <div className="feature-card">
          <h3>For Students</h3>
          <p>Browse courses, register, and start learning today</p>
        </div>
      </div>
    </div>
  );
};

export default Home;

