import React from "react";
import heroImage from "./images/background5.jpg"; // Use a high-resolution 2000px+ image
import "./Hero.css";

export default function Hero() {
  return (
    <section
      id="home"
      className="hero"
      style={{ backgroundImage: `url(${heroImage})` }}
    >
      <div className="hero-overlay" />

      <div className="hero-content">
        <p className="hero-subtitle">MARCI METZGER - THE RIDGE REALTY GROUP</p>
        <h1 className="hero-title">PAHRUMP REALTOR</h1>
        <p className="hero-tagline">
          Helping buyers and sellers navigate the Pahrump real estate market with confidence for over 30 years.
        </p>
        <a href="#contact" className="hero-btn">
          BOOK A CONSULTATION
        </a>
      </div>
    </section>
  );
}
