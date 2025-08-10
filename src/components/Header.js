import React from "react";
import { Link } from "react-router-dom";
import "./Header.css";

export default function Header() {
  return (
    <header className="header">
      <div className="container header-container">
        <div className="logo">
          <Link to="/">🍋 Little Lemon</Link>
        </div>
        <nav className="nav">
          <Link to="/">Home</Link>
          <Link to="/booking">Reserve Table</Link>
          <Link to="/admin">Admin</Link>
        </nav>
      </div>
    </header>
  );
}