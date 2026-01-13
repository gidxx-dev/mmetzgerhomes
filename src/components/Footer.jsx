import React from "react";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <h3>Marci Metzger</h3>
        <p>Trusted Real Estate Professional in Pahrump, NV</p>

        <div className="footer-contact">
          <p>📞 (206) 919-6886</p>
          <p>✉️ marcimetzger@gmail.com</p>
        </div>

        <p className="copyright">
          © {new Date().getFullYear()} Marci Metzger. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
