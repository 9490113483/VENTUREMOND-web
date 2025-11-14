import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi";
import "./Navbar.css";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLinkClick = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <div className="navbar-container">
        {/* Logo / Brand */}
        <div className="logo">
          <Link to="/" onClick={handleLinkClick}>
            <span className="logo-icon">🌐</span>
            <span className="logo-text">Venturemond</span>
          </Link>
        </div>

        {/* Links */}
        <nav className={`nav-links ${menuOpen ? "open" : ""}`}>
          <Link to="/" onClick={handleLinkClick}>Home</Link>
          <Link to="/studio" onClick={handleLinkClick}>Studio</Link>
          <Link to="/saas" onClick={handleLinkClick}>SaaS</Link>
          <Link to="/blogs" onClick={handleLinkClick}>Blogs</Link>
          <Link to="/contact" onClick={handleLinkClick}>Contact</Link>
        </nav>

        {/* Actions */}
        <div className="nav-actions">
          <Link className="contact-btn" to="/contact">Get in touch</Link>

          <button
            className="menu-btn"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            {menuOpen ? <FiX size={22} /> : <FiMenu size={22} />}
          </button>
        </div>
      </div>
    </header>
  );
}
