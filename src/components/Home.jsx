import React from "react";
import Hero from "./Hero";
import About from "./About";
import SearchForm from "./SearchForm";
import Gallery from "./Gallery";
import Contact from "./Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <SearchForm />
      <Gallery />
      <Contact />
    </>
  );
}
