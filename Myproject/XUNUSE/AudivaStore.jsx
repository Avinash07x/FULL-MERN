import React, { useState, useEffect } from 'react';
import { ShoppingCart, Menu, X, Star, ChevronRight, Volume2, Headphones, Zap } from 'lucide-react';

const AudivaStore = () => {
  const [scrollY, setScrollY] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const products = [
    {
      id: 1,
      name: 'Douglas',
      type: 'Headphone',
      price: 120,
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop',
      colors: ['bg-gray-800', 'bg-white', 'bg-gray-400']
    },
    {
      id: 2,
      name: 'Bang & Olufsen',
      type: 'Headphone',
      price: 120,
      image: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=500&h=500&fit=crop',
      colors: ['bg-gray-800', 'bg-white', 'bg-gray-400']
    },
    {
      id: 3,
      name: 'Sony',
      type: 'Headphone',
      price: 120,
      image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=500&h=500&fit=crop',
      colors: ['bg-blue-900', 'bg-orange-600', 'bg-gray-700']
    },
    {
      id: 4,
      name: 'Vankyo',
      type: 'Headphone',
      price: 120,
      image: 'https://images.unsplash.com/photo-1524678606370-a47ad25cb82a?w=500&h=500&fit=crop',
      colors: ['bg-gray-800', 'bg-white', 'bg-gray-400']
    },
    {
      id: 5,
      name: 'Cowin',
      type: 'Headphone',
      price: 120,
      image: 'https://images.unsplash.com/photo-1487215078519-e21cc028cb29?w=500&h=500&fit=crop',
      colors: ['bg-gray-900', 'bg-white', 'bg-gray-400']
    },
    {
      id: 6,
      name: 'Dyson Aluminium',
      type: 'Headphone',
      price: 120,
      image: 'https://images.unsplash.com/photo-1545127398-14699f92334b?w=500&h=500&fit=crop',
      colors: ['bg-gray-800', 'bg-white', 'bg-gray-400']
    }
  ];

  const heroParallax = scrollY * 0.5;
  const textParallax = scrollY * 0.3;
  const productParallax = scrollY * 0.15;

  return (
    <div className="bg-black text-white min-h-screen overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-lg border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="text-3xl font-bold tracking-wider">Audiva</div>
          
          <div className="hidden md:flex items-center gap-8">
            <a href="#" className="hover:text-orange-500 transition-colors">Home</a>
            <a href="#products" className="hover:text-orange-500 transition-colors">Products</a>
            <a href="#technology" className="hover:text-orange-500 transition-colors">Technology</a>
            <a href="#support" className="hover:text-orange-500 transition-colors">Support</a>
            <a href="#about" className="hover:text-orange-500 transition-colors">About</a>
          </div>

          <div className="flex items-center gap-4">
            <button className="relative p-2 hover:bg-gray-800 rounded-full transition-colors">
              <ShoppingCart size={24} />
              <span className="absolute -top-1 -right-1 bg-orange-600 text-xs w-5 h-5 rounded-full flex items-center justify-center">3</span>
            </button>
            <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 bg-black pt-20 px-6">
          <div className="flex flex-col gap-6 text-2xl">
            <a href="#" className="hover:text-orange-500 transition-colors">Home</a>
            <a href="#products" className="hover:text-orange-500 transition-colors">Products</a>
            <a href="#technology" className="hover:text-orange-500 transition-colors">Technology</a>
            <a href="#support" className="hover:text-orange-500 transition-colors">Support</a>
            <a href="#about" className="hover:text-orange-500 transition-colors">About</a>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden pt-16">
        <div 
          className="absolute inset-0 bg-gradient-to-br from-orange-900/20 via-black to-blue-900/20"
          style={{ transform: `translateY(${heroParallax}px)` }}
        />
        
        <div className="relative z-10 text-center px-6 max-w-5xl">
          <div 
            className="mb-8"
            style={{ transform: `translateY(${-textParallax}px)`, opacity: 1 - scrollY / 500 }}
          >
            <h1 className="text-6xl md:text-8xl font-bold mb-4 bg-gradient-to-r from-orange-500 to-orange-300 bg-clip-text text-transparent">
              LOUDER THAN LUXURY
            </h1>
            <p className="text-xl md:text-2xl text-gray-400 mb-8">
              Immersive Listening. Noise-Cancelling. Designed to Perfection.
            </p>
          </div>

          <div 
            className="relative w-64 h-64 md:w-96 md:h-96 mx-auto mb-8"
            style={{ transform: `scale(${1 + scrollY / 2000}) rotate(${scrollY * 0.1}deg)` }}
          >
            <img 
              src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=800&fit=crop" 
              alt="Hero Headphones"
              className="w-full h-full object-contain drop-shadow-2xl"
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="px-8 py-4 bg-orange-600 hover:bg-orange-700 rounded-full font-semibold transition-all transform hover:scale-105 flex items-center gap-2">
              Shop Collection <ChevronRight size={20} />
            </button>
            <button className="px-8 py-4 border border-gray-600 hover:border-orange-500 rounded-full font-semibold transition-all">
              Learn More
            </button>
          </div>

          <div className="mt-12 flex justify-center gap-8 text-sm text-gray-400">
            <div className="flex items-center gap-2">
              <Star className="fill-orange-500 text-orange-500" size={16} />
              <span>4.5/5 Customer Rating</span>
            </div>
            <div className="hidden sm:flex items-center gap-2">
              <Headphones size={16} />
              <span>Premium Sound Quality</span>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronRight className="rotate-90 text-gray-600" size={32} />
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6 relative">
        <div 
          className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8"
          style={{ transform: `translateY(${(scrollY - 400) * 0.1}px)` }}
        >
          <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-8 rounded-2xl border border-gray-700 hover:border-orange-500 transition-all transform hover:-translate-y-2">
            <div className="w-16 h-16 bg-orange-600/20 rounded-full flex items-center justify-center mb-4">
              <Volume2 className="text-orange-500" size={32} />
            </div>
            <h3 className="text-2xl font-bold mb-4">3D Spatial Audio</h3>
            <p className="text-gray-400">Immersive sound that surrounds you from every direction with precision-engineered drivers.</p>
          </div>

          <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-8 rounded-2xl border border-gray-700 hover:border-orange-500 transition-all transform hover:-translate-y-2">
            <div className="w-16 h-16 bg-orange-600/20 rounded-full flex items-center justify-center mb-4">
              <Zap className="text-orange-500" size={32} />
            </div>
            <h3 className="text-2xl font-bold mb-4">Fast Charging</h3>
            <p className="text-gray-400">45 seconds of charging gives you 33 minutes of playback time. Full charge in just 9 hours.</p>
          </div>

          <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-8 rounded-2xl border border-gray-700 hover:border-orange-500 transition-all transform hover:-translate-y-2">
            <div className="w-16 h-16 bg-orange-600/20 rounded-full flex items-center justify-center mb-4">
              <Headphones className="text-orange-500" size={32} />
            </div>
            <h3 className="text-2xl font-bold mb-4">Active Noise Cancellation</h3>
            <p className="text-gray-400">Hybrid ANC technology blocks out distractions and immerses you in pure sound.</p>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section id="products" className="py-20 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold mb-4">Refined Design</h2>
            <p className="text-xl text-gray-400">Intelligent Sound. Refined Design.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <div 
                key={product.id}
                className="group relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl overflow-hidden border border-gray-700 hover:border-orange-500 transition-all transform hover:-translate-y-4"
                style={{ 
                  transform: `translateY(${(scrollY - 1000) * 0.05 * (index + 1)}px)`,
                  opacity: Math.min(1, Math.max(0, (scrollY - 800) / 300))
                }}
              >
                <div className="relative h-64 overflow-hidden bg-gradient-to-br from-gray-800 to-gray-900">
                  <img 
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-orange-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    ${product.price}
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-1 mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="fill-orange-500 text-orange-500" size={16} />
                    ))}
                    <span className="text-gray-400 text-sm ml-2">4.5</span>
                  </div>
                  
                  <h3 className="text-2xl font-bold mb-2">{product.name}</h3>
                  <p className="text-gray-400 mb-4">{product.type}</p>

                  <div className="flex items-center justify-between">
                    <div className="flex gap-2">
                      {product.colors.map((color, i) => (
                        <button 
                          key={i}
                          className={`w-6 h-6 rounded-full ${color} border-2 border-gray-600 hover:border-orange-500 transition-colors`}
                        />
                      ))}
                    </div>

                    <button className="px-6 py-2 bg-orange-600 hover:bg-orange-700 rounded-full font-semibold transition-all transform hover:scale-105 flex items-center gap-2">
                      <ShoppingCart size={18} />
                      Add
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Promotional Banner */}
      <section className="py-20 px-6 relative overflow-hidden">
        <div 
          className="max-w-7xl mx-auto relative"
          style={{ transform: `translateX(${(scrollY - 2000) * 0.1}px)` }}
        >
          <div className="bg-gradient-to-r from-orange-600 to-orange-800 rounded-3xl p-12 md:p-20 relative overflow-hidden">
            <div className="absolute inset-0 bg-black/20" />
            <div className="relative z-10 max-w-2xl">
              <div className="inline-block bg-black/30 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-semibold mb-6">
                BEST OFFER
              </div>
              <h2 className="text-4xl md:text-6xl font-bold mb-6">
                Hurry up! Sale Ends In
              </h2>
              <div className="flex gap-4 mb-8 text-center">
                <div className="bg-black/30 backdrop-blur-sm px-6 py-4 rounded-xl">
                  <div className="text-3xl font-bold">10</div>
                  <div className="text-sm text-gray-300">Days</div>
                </div>
                <div className="bg-black/30 backdrop-blur-sm px-6 py-4 rounded-xl">
                  <div className="text-3xl font-bold">09</div>
                  <div className="text-sm text-gray-300">Hours</div>
                </div>
                <div className="bg-black/30 backdrop-blur-sm px-6 py-4 rounded-xl">
                  <div className="text-3xl font-bold">33</div>
                  <div className="text-sm text-gray-300">Minutes</div>
                </div>
                <div className="bg-black/30 backdrop-blur-sm px-6 py-4 rounded-xl">
                  <div className="text-3xl font-bold">45</div>
                  <div className="text-sm text-gray-300">Seconds</div>
                </div>
              </div>
              <button className="px-8 py-4 bg-white text-orange-600 hover:bg-gray-100 rounded-full font-bold transition-all transform hover:scale-105">
                Shop Now
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="support" className="py-20 px-6 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4">What Our Customers Say</h2>
            <div className="flex items-center justify-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="fill-orange-500 text-orange-500" size={24} />
              ))}
              <span className="text-2xl ml-2">4.5</span>
              <span className="text-gray-400 ml-2">+51K Customer Reviews</span>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {['Switzerland', 'Belgium', 'Germany'].map((country, i) => (
              <div 
                key={i}
                className="bg-gray-800 p-8 rounded-2xl border border-gray-700"
                style={{ transform: `translateY(${(scrollY - 2500) * 0.05 * (i + 1)}px)` }}
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className="fill-orange-500 text-orange-500" size={16} />
                  ))}
                </div>
                <p className="text-gray-300 mb-4">
                  "Completely Changed The Way I Listen To Music. Simply Awesome!"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-700 rounded-full" />
                  <div>
                    <div className="font-semibold">Maria Mueller</div>
                    <div className="text-sm text-gray-400">{country}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-gray-800 py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="text-3xl font-bold mb-4">Audiva</div>
              <p className="text-gray-400">© 2025 Audiva. Designed by Sahil Dobsaya</p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Products</h4>
              <div className="space-y-2 text-gray-400">
                <div>Headphones</div>
                <div>Earphones</div>
                <div>Speakers</div>
                <div>Accessories</div>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <div className="space-y-2 text-gray-400">
                <div>Shipping</div>
                <div>Returns</div>
                <div>FAQ</div>
                <div>Technology</div>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-4">About</h4>
              <div className="space-y-2 text-gray-400">
                <div>Collections</div>
                <div>Headphones</div>
                <div>Support</div>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>Hybrid Active Noise Cancelling Headphones. Designed To Deliver Pure Audio And Deep Immersion.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default AudivaStore;