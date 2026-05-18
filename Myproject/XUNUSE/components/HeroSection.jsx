import { ChevronRight } from "lucide-react";
import React from "react";
import Hero from "../assets/hero1.jpg";

const HeroSection = () => {
  return (
    <section className="min-h-screen bg-black text-white pt-20 relative overflow-hidden">
      <div className="hidden lg:block absolute top-20 right-10 rotate-90 text-xs lg:text-sm tracking-widest">
        <div className="bg-red-800 px-4 py-2">★ The Best Hoodie Collection 2025</div>
      </div>

      <div className="container mx-auto px-4 md:px-8 py-10 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div>
            <div className="text-5xl md:text-7xl lg:text-8xl font-black leading-none mb-6 md:mb-8">
              <div>EDOST</div>
              <div className="flex items-center gap-2 md:gap-4">
                <span>FLAME</span>
                <div className="w-16 h-16 md:w-24 md:h-24 lg:w-32 lg:h-32 bg-yellow-400 rounded-full flex items-center justify-center text-4xl md:text-5xl lg:text-6xl transform -rotate-12">
                  🔥
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4 mb-6 md:mb-8">
              <div className="w-14 h-14 md:w-20 md:h-20 bg-white rounded-lg overflow-hidden flex-shrink-0">
                <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-400 flex items-center justify-center text-2xl md:text-3xl">
                  👤
                </div>
              </div>
              <p className="text-xs md:text-sm">
                A hoodie is the perfect mix of comfort, style and versatility
              </p>
            </div>
            <button className="bg-yellow-400 text-black px-6 md:px-8 py-2 md:py-3 font-bold hover:bg-yellow-300 transition-colors flex items-center gap-2 text-sm md:text-base">
              START SHOPPING <ChevronRight className="w-4 h-4 md:w-5 md:h-5" />
            </button>
          </div>

          <div className="relative mt-8 lg:mt-0">
            <div className="bg-gray-800 rounded-3xl p-4 md:p-8 transform rotate-3 hover:rotate-0 transition-transform">
              <div className="bg-white rounded-2xl overflow-hidden mb-4">
                <div className="aspect-[3/4] bg-gradient-to-br from-gray-100 to-gray-300 flex items-center justify-center text-6xl md:text-8xl lg:text-9xl">
                  <img src={Hero} alt="" />
                </div>
              </div>
              <div className="flex justify-between items-center text-white">
                <div>
                  <div className="text-xs md:text-sm text-gray-400">$ 193</div>
                  <div className="font-bold text-base md:text-xl">ESCONDIDA HOODIE</div>
                </div>
                <div className="text-xs md:text-sm text-gray-400">OPERATION</div>
              </div>
            </div>
            <div className="absolute -bottom-5 -left-5 md:-bottom-10 md:-left-10 w-16 h-16 md:w-24 md:h-24 bg-yellow-400 text-black rounded-full flex items-center justify-center font-bold transform -rotate-12 text-sm md:text-base">
              $ 193
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;