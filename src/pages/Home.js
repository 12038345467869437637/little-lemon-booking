import React from "react";
import "./Home.css";

// Import images from src/assets
import dish1 from "./images/greek-salad.jpeg";
import dish2 from "./images/bruschetta.jpeg";
import dish3 from "./images/lemon-dessert.jpeg";

export default function Home() {
  return (
    <div className="home-container">
      {/* Hero Section */}
      <section
        className="hero"
      >
        <div className="hero-overlay">
          <h1>Welcome to Little Lemon 🍋</h1>
          <p>Fresh Mediterranean flavors, right at your table.</p>
          <button className="cta-btn">Book a Table</button>
        </div>
      </section>

      {/* Featured Dishes */}
      <section className="featured">
        <h2>Our Specialties</h2>
        <div className="featured-grid">
          <div className="card">
            <img src={dish1} alt="Greek Salad" />
            <h3>Greek Salad</h3>
            <p>Crisp lettuce, tomatoes, feta cheese, and olives.</p>
          </div>
          <div className="card">
            <img src={dish2} alt="Bruschetta" />
            <h3>Bruschetta</h3>
            <p>Grilled bread with garlic, tomatoes, and basil.</p>
          </div>
          <div className="card">
            <img src={dish3} alt="Lemon Dessert" />
            <h3>Lemon Dessert</h3>
            <p>Sweet and tangy, with a refreshing lemon twist.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
