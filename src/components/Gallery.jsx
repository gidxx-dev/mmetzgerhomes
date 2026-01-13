import React from "react";
import "./Gallery.css";

export default function Gallery() {
  const images = [
    "/images/prop1.jpg",
    "/images/prop2.jpg",
    "/images/prop3.jpg",
  ];

  return (
    <section className="gallery">
      <h2>Featured Properties</h2>
      <div className="gallery-grid">
        {images.map((img, i) => (
          <img key={i} src={img} alt={`Property ${i + 1}`} />
        ))}
      </div>
    </section>
  );
}
