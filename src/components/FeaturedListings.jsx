import React, { useState } from "react";
import ListingDetailModal from "./ListingDetailModal"; // Import your modal component
import "./FeaturedListings.css";

import house1 from "./images/unit1.webp";
import house2 from "./images/unit2.webp";
import house3 from "./images/gallery2.webp";
import house4 from "./images/gallery3.webp";

export default function FeaturedListings() {
  const listings = [
    { id: 1, img: house1, title: "Modern Family Home", location: "Pahrump, NV", price: "$450,000" },
    { id: 2, img: house2, title: "Cozy Desert Retreat", location: "Pahrump, NV", price: "$350,000" },
    { id: 3, img: house3, title: "Luxury Villa", location: "Pahrump, NV", price: "$850,000" },
    { id: 4, img: house4, title: "Charming Ranch", location: "Pahrump, NV", price: "$525,000" },
  ];

  // State to track which listing is selected for modal
  const [selectedListing, setSelectedListing] = useState(null);

  // Open modal with selected listing
  const openModal = (listing) => {
    setSelectedListing(listing);
  };

  // Close modal
  const closeModal = () => {
    setSelectedListing(null);
  };

  return (
    <section id="listings" className="listings-section">
      <div className="listings-container">
        <h2>Featured Listings</h2>
        <p className="listings-intro">
          Explore a selection of our featured properties in Pahrump, NV.
        </p>

        <div className="listings-grid">
          {listings.map((listing) => (
            <div
              key={listing.id}
              className="listing-card"
              onClick={() => openModal(listing)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === "Enter" && openModal(listing)}
            >
              <div className="listing-image">
                <img src={listing.img} alt={listing.title} />
                <div className="listing-overlay">
                  <p>{listing.title}</p>
                  <span>{listing.location}</span>
                  <span className="price">{listing.price}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal component - rendered only if a listing is selected */}
      <ListingDetailModal listing={selectedListing} onClose={closeModal} />
    </section>
  );
}
