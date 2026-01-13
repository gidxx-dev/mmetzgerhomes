import React from "react";
import "./ListingDetailModal.css";

export default function ListingDetailModal({ listing, onClose }) {
  if (!listing) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-content"
        onClick={(e) => e.stopPropagation()}
      >
        <button className="modal-close" onClick={onClose} aria-label="Close">
          &times;
        </button>

        {/* Use the imported image directly */}
        <img
          src={listing.img}  // <- make sure this is the imported image variable from FeaturedListings
          alt={listing.title}
          className="modal-image"
        />

        <h2>{listing.title}</h2>
        <p><strong>Location:</strong> {listing.location}</p>
        <p><strong>Price:</strong> {listing.price}</p>
        <p>Write full feature of the house/unit here.</p>
      </div>
    </div>
  );
}
