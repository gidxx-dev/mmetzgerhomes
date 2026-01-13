import React from "react";
import "./About.css";
import marciImg from "./images/marci-profile.webp";

export default function About() {
  return (
    <section id="about" className="about-section">
      <div className="about-container animate">
        {/* Image */}
        <div className="about-image">
          <img src={marciImg} alt="Marci Metzger" />
        </div>

        {/* Text content */}
        <div className="about-text">
          <h2>About Marci Metzger</h2>
          <p>
            With over 30 years of experience in real estate, Marci Metzger has
            been helping buyers and sellers in Pahrump, NV make confident,
            informed decisions. Her deep knowledge of the local market and
            commitment to clients’ success sets her apart.
          </p>

          <div className="about-stats">
            <div className="stat">
              <h3>30+</h3>
              <p>Years Experience</p>
            </div>
            <div className="stat">
              <h3>500+</h3>
              <p>Properties Sold</p>
            </div>
            <div className="stat">
              <h3>100%</h3>
              <p>Client Satisfaction</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
