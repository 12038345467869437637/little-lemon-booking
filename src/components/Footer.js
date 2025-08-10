import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-section">
          <h4>🍋 Little Lemon</h4>
          <p>Delicious Mediterranean cuisine in the heart of your city.</p>
        </div>
        <div className="footer-section">
          <h4>Quick Links</h4>
          <Link to="/">Home</Link>
          <Link to="/booking">Reserve Table</Link>
          <Link to="/admin">Admin</Link>
        </div>
        <div className="footer-section">
          <h4>Contact</h4>
          <p>Email: info@littlelemon.com</p>
          <p>Phone: +1 (555) 123-4567</p>
        </div>
      </div>
      <div className="footer-bottom">
        &copy; {new Date().getFullYear()} Little Lemon. All rights reserved.
      </div>
    </footer>
  );
}
