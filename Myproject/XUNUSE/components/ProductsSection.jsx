import React from "react";
import product1 from "../assets/pro1.jpg";
import product2 from "../assets/pro4.jpg";

const ProductsSection = () => {
  const products = [
    {
      name: "ESCONDIDA HOODIE",
      price: "$193",
      color: "SECOMPTON",
      images: product1,
      desc: "A hoodie that perfectly captures the new essence of what makes street comfortable"
    },
    {
      name: "DARK BLUE HOODIE",
      price: "$190.00",
      color: "DARK BLUE",
      images: product2,
      desc: "A stylish and cozy blue hoodie made from soft, high-quality fabric perfect for any occasion"
    }
  ];

  return (
    <section className="min-h-screen bg-white pt-24 md:pt-32 pb-20">
      <div className="hidden lg:block absolute top-32 right-10 rotate-90 text-xs lg:text-sm tracking-widest">
        <div className="bg-red-800 text-white px-4 py-2">★ The Best Hoodie Collection 2025</div>
      </div>

      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
          <div>
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-black mb-2 md:mb-4">THE PERFECT STYLE</h2>
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-black mb-8 md:mb-12">& COMFORT</h2>

            <div className="space-y-8 md:space-y-12">
              {products.map((product, idx) => (
                <div key={idx} className="bg-gray-100 rounded-2xl md:rounded-3xl p-4 md:p-8">
                  <div className="flex flex-col md:flex-row justify-between items-start gap-4 mb-4 md:mb-6">
                    <div className="bg-white rounded-xl md:rounded-2xl overflow-hidden w-full md:w-48 h-48 md:h-64">
                      <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-400 flex items-center justify-center text-6xl md:text-8xl">
                        <img src={product.images} alt="" />
                      </div>
                    </div>
                    <button className="bg-black text-white px-3 md:px-4 py-2 rounded-full text-xs md:text-sm hover:bg-gray-800 transition-colors w-full md:w-auto">
                      VIEW ALL COLLECTION ↗
                    </button>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <div className="font-bold text-base md:text-xl">{product.name}</div>
                      <div className="font-bold text-base md:text-xl">{product.price}</div>
                    </div>
                    <div className="text-xs md:text-sm text-gray-600">{product.color}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="bg-red-800 text-white rounded-2xl md:rounded-3xl p-8 md:p-12 mb-6 md:mb-8">
              <h3 className="text-3xl md:text-4xl lg:text-5xl font-black text-center lg:text-left">
                OUR HAPPY CUSTOMERS SAY!
              </h3>
            </div>

            {products.map((product, idx) => (
              <div key={idx} className="bg-yellow-100 rounded-2xl md:rounded-3xl p-6 md:p-8 mb-4 md:mb-6">
                <p className="text-xs md:text-sm">{product.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;
