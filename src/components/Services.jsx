import React from "react";
import "./Services.css";
import buyIcon from "./images/buy.png";       // add appropriate icons
import sellIcon from "./images/sell.png";
import relocateIcon from "./images/relocate.png";

export default function Services() {
  return (
    <section id="services" className="services-section">
      <div className="services-container">
        <h2>Our Services</h2>
        <p className="services-intro">
          We provide personalized real estate services to help you navigate
          buying, selling, or relocating with confidence.
        </p>

        <div className="services-cards">
          <div className="service-card">
            <img src={buyIcon} alt="Buy" />
            <h3>Buy a Home</h3>
            <p>
              Find the perfect home in Pahrump, NV with expert guidance every
              step of the way.
            </p>
          </div>

          <div className="service-card">
            <img src={sellIcon} alt="Sell" />
            <h3>Sell Your Property</h3>
            <p>
              Get top value for your property with our proven marketing
              strategies and local expertise.
            </p>
          </div>

          <div className="service-card">
            <img src={relocateIcon} alt="Relocate" />
            <h3>Relocate</h3>
            <p>
              Seamless relocation services to help you move to Pahrump or
              surrounding areas effortlessly.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
