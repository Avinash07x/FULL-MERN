import React, { useState } from "react";
import CollectionSection from "./components/CollectionSection";
import FairyDust from "./components/FairyDust";
import FooterSection from "./components/FooterSection";
import HeroSection from "./components/HeroSection";
import Navbar from "./components/Navbar";
import ProductsSection from "./components/ProductsSection";
import TestimonialsSection from "./components/TestimonialsSection";

const App = () => {
  const [currentPage, setCurrentPage] = useState("home"); // <-- FIXED

  return (
    <div className="min-h-screen bg-gray-100 font-sans overflow-x-hidden cursor-grab">
      <FairyDust />
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />

      <HeroSection />
      <CollectionSection />
      <ProductsSection />
      <TestimonialsSection />

      <FooterSection />
    </div>
  );
};

export default App;
