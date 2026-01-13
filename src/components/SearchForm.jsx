import React from "react";
import "./SearchForm.css";

export default function SearchForm() {
  return (
    <section className="search-form">
      <h2>Find Your Dream Home</h2>
      <form>
        <input type="text" placeholder="Location" />
        <input type="number" placeholder="Min Price" />
        <input type="number" placeholder="Max Price" />
        <button type="submit">Search</button>
      </form>
    </section>
  );
}
