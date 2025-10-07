import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = ({ user, logout }) => {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-lg sticky-top">
      <div className="container">
        <Link className="navbar-brand d-flex align-items-center" to="/">
          <div className="logo-container me-3">
            <div className="smile-logo">
              <span className="smile-icon">SC</span>
              <span className="tooth-accent">+</span>
            </div>
          </div>
          <div className="brand-text">
            <span className="brand-name">SmileCare</span>
            <small className="brand-tagline d-block">Professional</small>
          </div>
        </Link>
        
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>
        
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto">
            <li className="nav-item">
              <Link className="nav-link" to="/">Home</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/tracker">Tracker</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/symptom-checker">Symptom Checker</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/news">News</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/nutrition">Nutrition</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/dentist-finder">Find Dentist</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/kids-guide">Kids Guide</Link>
            </li>
          </ul>
          
          <ul className="navbar-nav">
            {user ? (
              <li className="nav-item dropdown">
                <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown">
                  <i className="fas fa-user me-1"></i>
                  {user.username}
                </a>
                <ul className="dropdown-menu">
                  <li><button className="dropdown-item" onClick={logout}>Logout</button></li>
                </ul>
              </li>
            ) : (
              <>
                <li className="nav-item">
                  <Link className="nav-link" to="/login">Login</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/register">Register</Link>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;