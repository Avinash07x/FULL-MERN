import React from "react";

const FooterSection = () => {
  
  return (
    <footer className="bg-black text-white py-8 md:py-12">
      <div className="container mx-auto px-4 md:px-8 text-center">
        <div className="text-4xl md:text-6xl font-black mb-4">COZY HOOD</div>
        <div className="text-xs md:text-sm text-gray-400 mb-6 md:mb-8">
          NEWSLETTER FOR THE LATEST TRENDS!
        </div>
        <div className="flex flex-col md:flex-row justify-center gap-4 mb-6 md:mb-8">
          <input 
            type="email" 
            placeholder="ENTER YOUR EMAIL" 
            className="bg-gray-800 px-4 md:px-6 py-2 md:py-3 rounded-full text-xs md:text-sm w-full md:w-96 focus:outline-none focus:ring-2 focus:ring-yellow-400"
          />
          <button className="bg-yellow-400 text-black px-6 md:px-8 py-2 md:py-3 rounded-full font-bold hover:bg-yellow-300 transition-colors text-xs md:text-sm whitespace-nowrap">
            ↑ BACK TO TOP
          </button>
        </div>
        <div className="flex justify-center gap-6 text-xs md:text-sm">
          <a href="#" className="hover:text-yellow-400 transition-colors">in</a>
          <a href="#" className="hover:text-yellow-400 transition-colors">Be</a>
          <a href="#" className="hover:text-yellow-400 transition-colors">ig</a>
          <a href="#" className="hover:text-yellow-400 transition-colors">db</a>
        </div>
        <div className="mt-6 md:mt-8 text-xs text-gray-600">
          ©2025 COZY HOOD. DESIGNED BY SMALL DORUKWITH
        </div>
      </div>
    </footer>
  );
};
export default FooterSection;
