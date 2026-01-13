import React, { useState, useEffect } from "react";
import "./Header.css";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // Determine active section
      const sections = ["home", "about", "services", "listings", "contact"];
      let current = "home";
      sections.forEach((section) => {
        const element = document.getElementById(section);
        if (element && window.scrollY >= element.offsetTop - 80) {
          current = section;
        }
      });
      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e, section) => {
    e.preventDefault();
    const element = document.getElementById(section);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 70,
        behavior: "smooth",
      });
    }
  };

  return (
    <header className={scrolled ? "header scrolled" : "header"}>
      <div className="header-container">
        <div className="logo">Marci Metzger</div>
        <nav>
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, "home")}
            className={activeSection === "home" ? "active" : ""}
          >
            Home
          </a>
          <a
            href="#about"
            onClick={(e) => handleNavClick(e, "about")}
            className={activeSection === "about" ? "active" : ""}
          >
            About
          </a>
          <a
            href="#services"
            onClick={(e) => handleNavClick(e, "services")}
            className={activeSection === "services" ? "active" : ""}
          >
            Services
          </a>
          <a
            href="#listings"
            onClick={(e) => handleNavClick(e, "listings")}
            className={activeSection === "listings" ? "active" : ""}
          >
            Listings
          </a>
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, "contact")}
            className={activeSection === "contact" ? "active" : ""}
          >
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
}
