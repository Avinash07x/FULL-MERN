import { Star, Menu, X } from "lucide-react";
import React, { useState } from "react";

const Navbar = ({ currentPage, setCurrentPage }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full bg-black text-white z-40 py-4 px-4 md:px-8">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 md:w-8 md:h-8 bg-red-600 rounded-full flex items-center justify-center">
            <Star size={16} fill="white" className="w-3 h-3 md:w-4 md:h-4" />
          </div>
          <span className="font-bold text-lg md:text-xl">COZY HOOD</span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-6">
          <button onClick={() => setCurrentPage("hero")} className="hover:text-yellow-400 transition-colors">HOME</button>
          <button onClick={() => setCurrentPage("collection")} className="hover:text-yellow-400 transition-colors">COLLECTION</button>
          <button onClick={() => setCurrentPage("products")} className="hover:text-yellow-400 transition-colors">PRODUCTS</button>
          <button onClick={() => setCurrentPage("testimonials")} className="hover:text-yellow-400 transition-colors">REVIEWS</button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-4 flex flex-col gap-4">
          <button onClick={() => { setCurrentPage("hero"); setMobileMenuOpen(false); }} className="hover:text-yellow-400 transition-colors text-left">HOME</button>
          <button onClick={() => { setCurrentPage("collection"); setMobileMenuOpen(false); }} className="hover:text-yellow-400 transition-colors text-left">COLLECTION</button>
          <button onClick={() => { setCurrentPage("products"); setMobileMenuOpen(false); }} className="hover:text-yellow-400 transition-colors text-left">PRODUCTS</button>
          <button onClick={() => { setCurrentPage("testimonials"); setMobileMenuOpen(false); }} className="hover:text-yellow-400 transition-colors text-left">REVIEWS</button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
