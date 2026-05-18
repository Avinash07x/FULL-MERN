import React from "react";
import Test1 from "../assets/pro1.jpg";
import Test2 from "../assets/pro1.jpg";
import Test3 from "../assets/pro1.jpg";

const TestimonialsSection = () => {
  const testimonials = [
    {
      text: "This hoodie is beyond comfortable! The fabric is super soft, and it keeps me warm and stylish. It feels durable.",
      author: "SMITH S."
    },
    {
      text: "Perfect for layering in colder weather or wearing events in its own during cool evenings. This was super Spacious, and the adjustable hood adds extra coziness!",
      author: "- CHRIS L."
    },
    {
      text: "Amazing quality! we washed it multiple times, and the color still hasn't faded or stitching is solid, and the material feels durable.",
      author: "- JAKE K."
    },
    {
      text: "I was looking for a hoodie that's both stylish and comfortable raisin and lounge at. Whether I'm lounging at home or heading out, it's my go!",
      author: "- SOPHIA R."
    }
  ];

  return (
    <section className="min-h-screen bg-red-800 text-white pt-24 md:pt-32 pb-20">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-black mb-4">COZY HOODIE</h2>
          <p className="text-base md:text-xl">The Best 30 Collection 2025 ★</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-12 md:mb-16">
          {testimonials.map((test, idx) => (
            <div key={idx} className="bg-yellow-100 text-black rounded-2xl md:rounded-3xl p-6 md:p-8">
              <p className="text-xs md:text-sm mb-4">{test.text}</p>
              <div className="font-bold text-sm md:text-base">{test.author}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          <div className="bg-white rounded-2xl md:rounded-3xl overflow-hidden">
            <div className="aspect-[3/4] bg-gradient-to-br from-gray-200 to-gray-400 flex items-center justify-center text-6xl md:text-8xl">
              <img src={Test3} alt="" />
            </div>
            <div className="p-4 text-black text-xs md:text-sm">
              How to create their iconlooks with Cozy Hood's rogues & accessories
            </div>
          </div>
          <div className="bg-white rounded-2xl md:rounded-3xl overflow-hidden">
            <div className="aspect-[3/4] bg-gradient-to-br from-red-400 to-orange-400 flex items-center justify-center text-6xl md:text-8xl">
              <img src={Test2} alt="" />
            </div>
            <div className="p-4 text-black text-xs md:text-sm">
              The power of color: express yourself with Cozy Hood's vibrant update
            </div>
          </div>
          <div className="bg-white rounded-2xl md:rounded-3xl overflow-hidden md:col-span-2 lg:col-span-1">
            <div className="aspect-[3/4] bg-gradient-to-br from-gray-300 to-gray-500 flex items-center justify-center text-6xl md:text-8xl">
              <img src={Test1} alt="" />
            </div>
            <div className="p-4 text-black text-xs md:text-sm">
              The power of color: express yourself with Cozy Hood's vibrant update
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
