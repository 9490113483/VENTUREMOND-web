import React from "react";
import "./Footer.css";
import { FaFacebookF, FaLinkedinIn, FaInstagram, FaTwitter } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Left Section - Logo & About */}
        <div className="footer-about">
          <h2 className="footer-logo">Venturemond</h2>
          <p>
            Empowering businesses through innovative strategies, creative design, and digital excellence.
          </p>

          <div className="footer-socials">
            <a href="#"><FaFacebookF /></a>
            <a href="#"><FaLinkedinIn /></a>
            <a href="#"><FaInstagram /></a>
            <a href="#"><FaTwitter /></a>
          </div>
        </div>

        {/* Middle Section - Quick Links */}
        <div className="footer-links">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/studio">Studio</a></li>
            <li><a href="/saas">SaaS</a></li>
            <li><a href="/blogs">Blogs</a></li>
          </ul>
        </div>

        {/* Right Section - Services */}
        <div className="footer-services">
          <h3>Services</h3>
          <ul>
            <li><a href="#">Web Development</a></li>
            <li><a href="#">UI/UX Design</a></li>
            <li><a href="#">App Development</a></li>
            <li><a href="#">Digital Marketing</a></li>
          </ul>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Venturemond. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
