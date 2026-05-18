import React from "react";
import coll1 from "../assets/Coll1.jpg";
import coll2 from "../assets/Coll2.jpg";
import coll3 from "../assets/Coll3.jpg";
import coll4 from "../assets/Coll4.jpg";

const CollectionSection = () => {
  const items = [
    { type: "PA", img: coll1 , color: "bg-orange-400" },
    { type: "SHOES", img: coll2 , color: "bg-amber-100" },
    { type: "CAPS", img: coll3 , color: "bg-orange-300" },
    { type: "HOODIE", img: coll4 , color: "bg-sky-200" }
  ];

  return (
    <section className="min-h-screen bg-white pt-24 md:pt-32 pb-20">
      <div className="hidden lg:block absolute top-32 right-10 rotate-90 text-xs lg:text-sm tracking-widest">
        <div className="bg-red-800 text-white px-4 py-2">★ The Best Hoodie Collection 2025</div>
      </div>

      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          <div>
            <h2 className="text-4xl md:text-6xl lg:text-8xl font-black leading-none mb-8 lg:mb-12 text-center lg:text-left">
              OUR COLLECTION
            </h2>
            <div className="grid grid-cols-2 gap-4 md:gap-6">
              {items.map((item, idx) => (
                <div key={idx} className={`${item.color} rounded-2xl md:rounded-3xl p-6 md:p-8 aspect-square flex flex-col items-center justify-center transform hover:scale-105 transition-transform`}>
                  <div className="text-4xl md:text-6xl mb-2 md:mb-4"><img src={item.img} alt="" /></div>
                  <div className="font-bold text-lg md:text-2xl">{item.type}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6 md:space-y-8">
            <div className="text-xs md:text-sm text-gray-500">
              A hoodie that won't just have a time of clothing it's a statement! comfort, style, and individuality
            </div>
            <div className="bg-black text-white rounded-2xl md:rounded-3xl p-8 md:p-12 transform -rotate-2 hover:rotate-0 transition-transform">
              <div className="text-4xl md:text-6xl lg:text-7xl font-black mb-4">NEW+HOODIE</div>
              <div className="text-4xl md:text-6xl lg:text-7xl font-black mb-6 md:mb-8">DESIGN</div>
              <p className="text-xs md:text-sm mb-6 md:mb-8">
                It faced likely you've referring to brand Allen, a rapper and enjoys enigmatic for individual releases better
              </p>
              <button className="bg-white text-black px-4 md:px-6 py-2 rounded-full font-bold hover:bg-gray-200 transition-colors text-xs md:text-sm">
                EXPLORE MORE HOODIE ↗
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};


export default CollectionSection;