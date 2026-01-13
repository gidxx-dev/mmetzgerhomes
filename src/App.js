import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import FeaturedListings from "./components/FeaturedListings";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import BackToTop from "./components/BackToTop";
import useScrollAnimation from "./hooks/useScrollAnimation";
import "./styles/animations.css";

function App() {
  useScrollAnimation(); // activates the scroll animations

  return (
    <>
      <Header />
      <Hero />
      <About />
      <Services />
      <FeaturedListings />
      <Contact />
      <Footer />
      <BackToTop />
    </>
  );
}

export default App;
