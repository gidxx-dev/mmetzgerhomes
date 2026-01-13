import React from "react";
import "./Contact.css";

export default function Contact() {
  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">
        <h2>Contact Marci Metzger</h2>
        <p className="contact-intro">
          Have questions or ready to start your real estate journey? Send a
          message below!
        </p>

        <div className="contact-content">
          {/* Contact form */}
          <form className="contact-form">
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Your Email" required />
            <textarea placeholder="Your Message" rows="5" required></textarea>
            <button type="submit">Send Message</button>
          </form>

          {/* Optional location / map */}
          <div className="contact-info">
            <h3>Office Location</h3>
            <p>Pahrump, Nevada</p>
            <p>Email: marci@example.com</p>
            <p>Phone: (555) 123-4567</p>
            {/* Optional: Embed a Google Map iframe */}
            <iframe
              title="Marci Metzger Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3270.605031566303!2d-116.0177!3d36.2085!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c9c7b82c9a2d03%3A0x9aeb5a0f56d14!2sPahrump%2C%20NV!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
              width="100%"
              height="250"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}
