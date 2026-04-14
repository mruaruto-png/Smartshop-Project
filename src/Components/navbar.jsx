// src/components/Navbar.jsx
import React from "react";
import { Link, NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="nav-wrapper" role="banner">
      <div className="nav-pill container" aria-label="Main navigation">
        <div className="nav-left">
          <Link to="/" className="brand" aria-label="SmartShop home">
            <div className="logo-text">
              <span className="logo-text-brand">SmartShop</span>
              <span className="logo-text-tag">AI</span>
            </div>
          </Link>
        </div>

        <nav className="nav-right" role="navigation" aria-label="Primary">
          <NavLink to="/" className="nav-link" end>
            <span className="nav-link-icon">🏠</span>
            Home
          </NavLink>

          <NavLink to="/alerts" className="nav-link">
            <span className="nav-link-icon">🔔</span>
            Alerts
          </NavLink>

          <NavLink to="/profile" className="nav-link">
            <span className="nav-link-icon">👤</span>
            Account
          </NavLink>

          <NavLink to="/signin" className="nav-link btn-signin">
            Sign In
          </NavLink>
        </nav>
      </div>
    </header>
  );
}