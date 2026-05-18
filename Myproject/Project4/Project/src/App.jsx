// import React, { useEffect, useRef, useState } from 'react';
// import { Menu, X, Phone, Mail, MapPin, Heart, Shield, Users, Award, ChevronRight, Activity } from 'lucide-react';

// const MedicalWebsite = () => {
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [activeSection, setActiveSection] = useState('home');
//   const [activePage, setActivePage] = useState('home');
//   const horizontalSectionRef = useRef(null);
//   const horizontalContainerRef = useRef(null);
//   const cursorCanvasRef = useRef(null);
//   const [formData, setFormData] = useState({ name: '', email: '', message: '' });
//   const [openFaq, setOpenFaq] = useState(null);

//   useEffect(() => {
//     let gradientPosition = 0;
//     let animationFrameId;

//     const animateGradient = () => {
//       gradientPosition += 0.3;
//       if (gradientPosition > 100) gradientPosition = 0;

//       document.body.style.background = `linear-gradient(-45deg, #3f51b1 0%, #5a55ae 13%, #7b5fac 25%, #8f6aae 38%, #a86aa4 50%, #cc6b8e 62%, #f18271 75%, #f3a469 87%, #f7c978 100%)`;
//       document.body.style.backgroundSize = '400% 400%';
//       document.body.style.backgroundPosition = `${gradientPosition}% ${gradientPosition}%`;

//       animationFrameId = requestAnimationFrame(animateGradient);
//     };

//     animationFrameId = requestAnimationFrame(animateGradient);

//     return () => {
//       if (animationFrameId) cancelAnimationFrame(animationFrameId);
//     };
//   }, []);

//   useEffect(() => {
//     const canvas = cursorCanvasRef.current;
//     if (!canvas) return;

//     const ctx = canvas.getContext('2d');
//     canvas.width = window.innerWidth;
//     canvas.height = window.innerHeight;

//     const trail = [];
//     const maxTrail = 30;
//     let mouseX = 0;
//     let mouseY = 0;
//     let animationFrameId;

//     const handleResize = () => {
//       canvas.width = window.innerWidth;
//       canvas.height = window.innerHeight;
//     };

//     const handleMouseMove = (e) => {
//       mouseX = e.clientX;
//       mouseY = e.clientY;
//       trail.push({ x: mouseX, y: mouseY, age: 0 });
//       if (trail.length > maxTrail) trail.shift();
//     };

//     const animate = () => {
//       ctx.clearRect(0, 0, canvas.width, canvas.height);

//       for (let i = 0; i < trail.length; i++) {
//         const point = trail[i];
//         const nextPoint = trail[i + 1];

//         if (nextPoint) {
//           const opacity = 1 - (point.age / maxTrail);
//           const size = 3 * (1 - point.age / maxTrail);

//           const gradient = ctx.createLinearGradient(point.x, point.y, nextPoint.x, nextPoint.y);
//           gradient.addColorStop(0, `rgba(0, 0, 0, ${opacity * 0.8})`);
//           gradient.addColorStop(1, `rgba(30, 30, 30, ${opacity * 0.6})`);

//           ctx.strokeStyle = gradient;
//           ctx.lineWidth = size;
//           ctx.lineCap = 'round';
//           ctx.lineJoin = 'round';

//           ctx.beginPath();
//           ctx.moveTo(point.x, point.y);

//           if (i < trail.length - 2) {
//             const xc = (point.x + nextPoint.x) / 2;
//             const yc = (point.y + nextPoint.y) / 2;
//             ctx.quadraticCurveTo(point.x, point.y, xc, yc);
//           } else {
//             ctx.lineTo(nextPoint.x, nextPoint.y);
//           }

//           ctx.stroke();
//         }

//         point.age++;
//       }

//       ctx.beginPath();
//       ctx.arc(mouseX, mouseY, 6, 0, Math.PI * 2);
//       ctx.fillStyle = 'rgba(0, 0, 0, 0.9)';
//       ctx.fill();

//       ctx.beginPath();
//       ctx.arc(mouseX, mouseY, 10, 0, Math.PI * 2);
//       ctx.strokeStyle = 'rgba(50, 50, 50, 0.6)';
//       ctx.lineWidth = 2;
//       ctx.stroke();

//       animationFrameId = requestAnimationFrame(animate);
//     };

//     window.addEventListener('resize', handleResize, { passive: true });
//     window.addEventListener('mousemove', handleMouseMove, { passive: true });
//     animationFrameId = requestAnimationFrame(animate);

//     return () => {
//       window.removeEventListener('resize', handleResize);
//       window.removeEventListener('mousemove', handleMouseMove);
//       if (animationFrameId) cancelAnimationFrame(animationFrameId);
//     };
//   }, []);

//   useEffect(() => {
//     const sections = document.querySelectorAll('section[id]');

//     const observer = new IntersectionObserver((entries) => {
//       entries.forEach(entry => {
//         if (entry.isIntersecting) {
//           setActiveSection(entry.target.id);
//         }
//       });
//     }, { threshold: 0.3 });

//     sections.forEach(section => observer.observe(section));

//     const horizontalSection = horizontalSectionRef.current;
//     const horizontalContainer = horizontalContainerRef.current;

//     if (horizontalSection && horizontalContainer && window.innerWidth >= 1024) {
//       const scrollWidth = horizontalContainer.scrollWidth;
//       const viewportWidth = window.innerWidth;

//       // Total horizontal distance to move
//       const scrollDistance = scrollWidth - viewportWidth;

//       let ticking = false;

//       const handleScroll = () => {
//         if (ticking) return;

//         ticking = true;

//         requestAnimationFrame(() => {
//           const sectionTop = horizontalSection.offsetTop;
//           const sectionHeight = horizontalSection.offsetHeight;
//           const viewportHeight = window.innerHeight;

//           // Vertical scrollable area inside section
//           const scrollableHeight = sectionHeight - viewportHeight;

//           const scrollY = window.scrollY;

//           if (scrollY >= sectionTop && scrollY <= sectionTop + scrollableHeight) {
//             const progress = (scrollY - sectionTop) / scrollableHeight;
//             const translateX = -progress * scrollDistance;

//             horizontalContainer.style.transform = `translate3d(${translateX}px, 0, 0)`;
//           }

//           // Reset at top
//           if (scrollY < sectionTop) {
//             horizontalContainer.style.transform = `translate3d(0, 0, 0)`;
//           }

//           // Lock at end
//           if (scrollY > sectionTop + scrollableHeight) {
//             horizontalContainer.style.transform = `translate3d(${-scrollDistance}px, 0, 0)`;
//           }

//           ticking = false;
//         });
//       };

//       window.addEventListener("scroll", handleScroll, { passive: true });

//       return () => {
//         window.removeEventListener("scroll", handleScroll);
//       };
//     }


//     return () => sections.forEach(section => observer.unobserve(section));
//   }, []);

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     alert('Thank you! Your message has been sent.');
//     setFormData({ name: '', email: '', message: '' });
//   };

//   const services = [
//     { icon: Heart, title: 'Cardiology', desc: 'Expert heart care and cardiovascular treatment' },
//     { icon: Activity, title: 'Emergency Care', desc: '24/7 emergency medical services' },
//     { icon: Shield, title: 'Preventive Care', desc: 'Comprehensive health screenings' },
//     { icon: Users, title: 'Family Medicine', desc: 'Complete family healthcare solutions' }
//   ];

//   const medicines = [
//     { name: 'Pain Relief', img: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&h=300&fit=crop', price: '$12.99', desc: 'Fast-acting relief' },
//     { name: 'Vitamins', img: 'https://images.unsplash.com/photo-1550572017-edd951aa8f72?w=400&h=300&fit=crop', price: '$24.99', desc: 'Daily essentials' },
//     { name: 'Antibiotics', img: 'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=400&h=300&fit=crop', price: '$18.99', desc: 'Prescription strength' },
//     { name: 'Supplements', img: 'https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?w=400&h=300&fit=crop', price: '$29.99', desc: 'Health boosters' },
//     { name: 'First Aid', img: 'https://images.unsplash.com/photo-1603398938378-e54eab446dde?w=400&h=300&fit=crop', price: '$15.99', desc: 'Emergency kit' },
//     { name: 'Skincare', img: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400&h=300&fit=crop', price: '$34.99', desc: 'Dermatologist approved' },
//     { name: 'Allergy Relief', img: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=400&h=300&fit=crop', price: '$16.99', desc: 'Seasonal support' },
//     { name: 'Wellness Pack', img: 'https://images.unsplash.com/photo-1631549916768-4119b2e5f926?w=400&h=300&fit=crop', price: '$45.99', desc: 'Complete care' }
//   ];

//   const faqs = [
//     { q: 'What are your operating hours?', a: 'We are open 24/7 for emergency services. Regular consultations are available Monday to Saturday, 9 AM to 8 PM.' },
//     { q: 'Do you accept insurance?', a: 'Yes, we accept most major insurance plans. Please contact our billing department for specific coverage details.' },
//     { q: 'How do I book an appointment?', a: 'You can book appointments through our website, mobile app, or by calling our helpline at +1 (555) 123-4567.' },
//     { q: 'Do you provide home healthcare services?', a: 'Yes, we offer home healthcare services including nursing care, physiotherapy, and diagnostic services.' },
//     { q: 'What should I bring for my first visit?', a: 'Please bring a valid ID, insurance card, list of current medications, and any previous medical records.' },
//     { q: 'Do you have pharmacy services?', a: 'Yes, we have an in-house pharmacy with a wide range of medications available at competitive prices.' }
//   ];

//   const hospitals = [
//     { name: 'MediCare Central Hospital', address: '123 Healthcare Ave, Medical District, NY 10001', distance: '0.5 km', specialties: 'Emergency, Cardiology, Surgery' },
//     { name: 'City General Hospital', address: '456 Wellness Street, Downtown, NY 10002', distance: '1.2 km', specialties: 'General Medicine, Pediatrics' },
//     { name: 'Advanced Medical Center', address: '789 Health Boulevard, Uptown, NY 10003', distance: '2.1 km', specialties: 'Oncology, Neurology, Orthopedics' },
//     { name: 'Community Healthcare Hub', address: '321 Care Lane, Suburb, NY 10004', distance: '3.5 km', specialties: 'Family Medicine, Diagnostics' }
//   ];

//   return (
//     <div className="relative min-h-screen" style={{ background: 'transparent' }}>
//       <canvas
//         ref={cursorCanvasRef}
//         className="fixed top-0 left-0 pointer-events-none z-50"
//         style={{ mixBlendMode: 'multiply' }}
//       />

//       <nav className="fixed top-0 w-full bg-white/60 backdrop-blur-xl z-40 shadow-lg border-b border-white/20">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex justify-between items-center">
//           <div className="flex items-center gap-2 group cursor-pointer" onClick={() => setActivePage('home')}>
//             <div className="bg-gradient-to-r from-purple-600 to-pink-500 p-2 rounded-lg transition-all duration-300 group-hover:scale-110 group-hover:rotate-12">
//               <Heart className="text-white" size={24} />
//             </div>
//             <span className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
//               MediCare
//             </span>
//           </div>

//           <div className="hidden md:flex gap-6 lg:gap-8">
//             {['home', 'services', 'products', 'contact'].map(item => (
//               <a
//                 key={item}
//                 href={activePage === 'home' ? `#${item}` : '#'}
//                 onClick={() => setActivePage('home')}
//                 className={`capitalize font-medium transition-all hover:text-purple-600 relative group ${activeSection === item && activePage === 'home' ? 'text-purple-600' : 'text-gray-700'
//                   }`}
//               >
//                 {item}
//                 <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-600 to-pink-500 transition-all duration-300 group-hover:w-full"></span>
//               </a>
//             ))}
//           </div>

//           <button className="md:hidden p-2 hover:bg-purple-50 rounded-lg transition-colors" onClick={() => setMenuOpen(!menuOpen)}>
//             {menuOpen ? <X size={24} /> : <Menu size={24} />}
//           </button>
//         </div>

//         {menuOpen && (
//           <div className="md:hidden bg-white/90 backdrop-blur-lg border-t">
//             {['home', 'services', 'products', 'contact'].map(item => (
//               <a
//                 key={item}
//                 href={`#${item}`}
//                 onClick={() => { setMenuOpen(false); setActivePage('home'); }}
//                 className="block px-6 py-3 capitalize hover:bg-purple-50 transition-colors"
//               >
//                 {item}
//               </a>
//             ))}
//             <button onClick={() => { setActivePage('faqs'); setMenuOpen(false); }} className="block w-full text-left px-6 py-3 capitalize hover:bg-purple-50 transition-colors">FAQs</button>
//             <button onClick={() => { setActivePage('hospitals'); setMenuOpen(false); }} className="block w-full text-left px-6 py-3 capitalize hover:bg-purple-50 transition-colors">Hospitals</button>
//             <button onClick={() => { setActivePage('help'); setMenuOpen(false); }} className="block w-full text-left px-6 py-3 capitalize hover:bg-purple-50 transition-colors">Help</button>
//             <button onClick={() => { setActivePage('support'); setMenuOpen(false); }} className="block w-full text-left px-6 py-3 capitalize hover:bg-purple-50 transition-colors">Support</button>
//           </div>
//         )}
//       </nav>

//       {activePage === 'home' && (
//         <>
//           <section id="home" className="min-h-screen flex items-center pt-20 px-4 sm:px-6 relative overflow-hidden">
//             <div className="absolute inset-0 overflow-hidden pointer-events-none">
//               <div className="absolute top-20 left-10 w-72 h-72 bg-purple-400/30 rounded-full blur-3xl animate-blob"></div>
//               <div className="absolute top-40 right-10 w-96 h-96 bg-pink-400/30 rounded-full blur-3xl animate-blob-delayed"></div>
//               <div className="absolute bottom-20 left-1/2 w-80 h-80 bg-orange-400/30 rounded-full blur-3xl animate-blob-more-delayed"></div>
//             </div>

//             <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8 md:gap-12 items-center w-full relative z-10">
//               <div className="space-y-6">
//                 <div className="inline-block px-4 py-2 bg-gradient-to-r from-purple-100 to-pink-100 rounded-full text-purple-700 font-semibold text-xs sm:text-sm backdrop-blur-sm shadow-lg">
//                   ✨ Trusted Healthcare Partner
//                 </div>
//                 <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
//                   Your Health,
//                   <span className="bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 bg-clip-text text-transparent"> Our Priority</span>
//                 </h1>
//                 <p className="text-gray-700 text-base sm:text-lg md:text-xl">
//                   Experience world-class medical care with compassionate professionals dedicated to your wellbeing.
//                 </p>
//                 <div className="flex gap-3 sm:gap-4 flex-wrap">
//                   <button className="px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-purple-600 to-pink-500 text-white rounded-full font-semibold hover:shadow-2xl hover:shadow-purple-500/50 hover:scale-105 transition-all flex items-center gap-2 text-sm sm:text-base">
//                     Book Appointment <ChevronRight size={20} />
//                   </button>
//                   <button className="px-6 sm:px-8 py-3 sm:py-4 border-2 border-purple-600 text-purple-600 rounded-full font-semibold hover:bg-purple-600 hover:text-white transition-all text-sm sm:text-base">
//                     Learn More
//                   </button>
//                 </div>
//               </div>
//               <div className="relative">
//                 <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-500 rounded-3xl blur-3xl opacity-30 animate-pulse"></div>
//                 <img
//                   src="https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=600&h=700&fit=crop"
//                   alt="Healthcare"
//                   className="relative rounded-3xl shadow-2xl hover:scale-105 hover:rotate-2 transition-all duration-500 w-full"
//                 />
//               </div>
//             </div>
//           </section>

//           <section id="services" className="min-h-screen flex items-center px-4 sm:px-6 py-20 relative">
//             <div className="max-w-7xl mx-auto w-full relative z-10">
//               <div className="text-center mb-12 md:mb-16">
//                 <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
//                   Our Services
//                 </h2>
//                 <p className="text-gray-700 text-base sm:text-lg">Comprehensive healthcare solutions for you and your family</p>
//               </div>
//               <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
//                 {services.map((service, i) => (
//                   <div
//                     key={i}
//                     className="bg-white/80 backdrop-blur-sm p-6 md:p-8 rounded-2xl shadow-lg hover:shadow-2xl hover:shadow-purple-500/30 transition-all hover:-translate-y-3 group cursor-pointer border border-white/20"
//                   >
//                     <div className="bg-gradient-to-br from-purple-600 to-pink-500 w-14 h-14 md:w-16 md:h-16 rounded-2xl flex items-center justify-center mb-4 md:mb-6 transition-all duration-300 shadow-lg group-hover:scale-110 group-hover:rotate-12">
//                       <service.icon className="text-white" size={28} />
//                     </div>
//                     <h3 className="text-lg md:text-xl font-bold mb-3 group-hover:text-purple-600 transition-colors">{service.title}</h3>
//                     <p className="text-gray-600 text-sm md:text-base">{service.desc}</p>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </section>

//           <section className="min-h-screen pt-32 pb-20 px-4 sm:px-6">
//             <div className="max-w-6xl mx-auto">
//               <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent text-center">
//                 Hospitals Near You
//               </h1>
//               <p className="text-center text-gray-700 mb-12 text-lg">Find the nearest healthcare facilities</p>

//               <div className="grid md:grid-cols-2 gap-6">
//                 {hospitals.map((hospital, i) => (
//                   <div key={i} className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-white/20 hover:shadow-2xl hover:shadow-purple-500/30 transition-all">
//                     <h3 className="text-xl font-bold mb-3 text-purple-600">{hospital.name}</h3>
//                     <div className="space-y-2 text-gray-600">
//                       <p className="flex items-start gap-2">
//                         <MapPin size={18} className="flex-shrink-0 mt-1 text-purple-500" />
//                         <span>{hospital.address}</span>
//                       </p>
//                       <p className="font-semibold text-gray-700">Distance: {hospital.distance}</p>
//                       <p className="text-sm">Specialties: {hospital.specialties}</p>
//                     </div>
//                     <button className="mt-4 px-6 py-2 bg-gradient-to-r from-purple-600 to-pink-500 text-white rounded-full hover:shadow-lg hover:scale-105 transition-all">
//                       Get Directions
//                     </button>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </section>

//           <section
//             id="products"
//             ref={horizontalSectionRef}
//             className="hidden md:block relative"
//             style={{ height: '300vh' }}
//           >
//             <div className="sticky top-0 h-screen flex items-center overflow-hidden">
//               <div className="w-full">
//                 <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-6 md:mb-8">
//                   <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-3 md:mb-4 bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 bg-clip-text text-transparent">
//                     Our Products
//                   </h2>
//                   <p className="text-gray-700 text-base md:text-lg">Scroll down to explore our medicine collection →</p>
//                 </div>
//                 <div
//                   ref={horizontalContainerRef}
//                   className="flex gap-4 md:gap-6 px-4 sm:px-6 transition-transform duration-100 ease-out will-change-transform"
//                 >
//                   {medicines.map((med, i) => (
//                     <div
//                       key={i}
//                       className="min-w-[280px] md:min-w-[320px] lg:min-w-[350px] bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg overflow-hidden group cursor-pointer flex-shrink-0 hover:shadow-2xl hover:shadow-pink-500/40 transition-all duration-300 border border-white/20"
//                     >
//                       <div className="relative overflow-hidden h-48 md:h-56 lg:h-64">
//                         <img
//                           src={med.img}
//                           alt={med.name}
//                           className="w-full h-full object-cover transition-all duration-700 group-hover:scale-125 group-hover:rotate-3"
//                         />
//                         <div className="absolute inset-0 bg-gradient-to-t from-purple-600/80 via-pink-500/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"></div>
//                         <div className="absolute bottom-3 md:bottom-4 left-3 md:left-4 text-white opacity-0 transition-all duration-300 transform translate-y-4 group-hover:opacity-100 group-hover:translate-y-0">
//                           <p className="text-xs md:text-sm font-medium">{med.desc}</p>
//                         </div>
//                       </div>
//                       <div className="p-4 md:p-5 lg:p-6">
//                         <h3 className="text-lg md:text-xl font-bold mb-2 group-hover:text-purple-600 transition-colors">{med.name}</h3>
//                         <div className="flex justify-between items-center gap-2">
//                           <span className="text-xl md:text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">{med.price}</span>
//                           <button className="px-4 md:px-6 py-2 bg-gradient-to-r from-purple-600 to-pink-500 text-white rounded-full hover:shadow-lg hover:shadow-purple-500/50 hover:scale-110 transition-all duration-300 text-sm md:text-base whitespace-nowrap">
//                             Add to Cart
//                           </button>
//                         </div>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             </div>
//           </section>

//           <section className="md:hidden py-20 px-4 sm:px-6">
//             <div className="max-w-7xl mx-auto">
//               <div className="text-center mb-12">
//                 <h2 className="text-3xl sm:text-4xl font-bold mb-4 bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 bg-clip-text text-transparent">
//                   Our Products
//                 </h2>
//                 <p className="text-gray-700 text-base sm:text-lg">Quality medicines for your health needs</p>
//               </div>
//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
//                 {medicines.map((med, i) => (
//                   <div
//                     key={i}
//                     className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg overflow-hidden group cursor-pointer hover:shadow-2xl hover:shadow-pink-500/40 transition-all duration-300 border border-white/20"
//                   >
//                     <div className="relative overflow-hidden h-48 sm:h-56">
//                       <img
//                         src={med.img}
//                         alt={med.name}
//                         className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
//                       />
//                       <div className="absolute inset-0 bg-gradient-to-t from-purple-600/70 via-pink-500/30 to-transparent"></div>
//                       <div className="absolute bottom-3 left-0 right-0 text-white">
//                         <p className="text-sm font-medium">{med.desc}</p>
//                       </div>
//                     </div>
//                     <div className="p-5">
//                       <h3 className="text-lg font-bold mb-3 group-hover:text-purple-600 transition-colors">{med.name}</h3>
//                       <div className="flex justify-between items-center">
//                         <span className="text-xl font-bold bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">{med.price}</span>
//                         <button className="px-5 py-2 bg-gradient-to-r from-purple-600 to-pink-500 text-white rounded-full hover:shadow-lg hover:scale-105 transition-all duration-300 text-sm">
//                           Add to Cart
//                         </button>
//                       </div>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </section>

//           <section className="min-h-screen pt-32 pb-20 px-4 sm:px-6">
//             <div className="max-w-4xl mx-auto">
//               <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent text-center">
//                 Frequently Asked Questions
//               </h1>
//               <p className="text-center text-gray-700 mb-12 text-lg">Find answers to common questions about our services</p>

//               <div className="space-y-4">
//                 {faqs.map((faq, i) => (
//                   <div key={i} className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20 overflow-hidden">
//                     <button
//                       onClick={() => setOpenFaq(openFaq === i ? null : i)}
//                       className="w-full px-6 py-5 text-left flex justify-between items-center hover:bg-purple-50/50 transition-colors"
//                     >
//                       <span className="font-bold text-lg text-gray-800">{faq.q}</span>
//                       <ChevronRight className={`transform transition-transform ${openFaq === i ? 'rotate-90' : ''}`} />
//                     </button>
//                     {openFaq === i && (
//                       <div className="px-6 pb-5 text-gray-600">
//                         {faq.a}
//                       </div>
//                     )}
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </section>

//           <section id="contact" className="min-h-screen flex items-center px-4 sm:px-6 py-20 relative">
//             <div className="max-w-7xl mx-auto w-full relative z-10">
//               <div className="text-center mb-12 md:mb-16">
//                 <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
//                   Get In Touch
//                 </h2>
//                 <p className="text-gray-700 text-base sm:text-lg">We are here to help you with any questions</p>
//               </div>
//               <div className="grid md:grid-cols-2 gap-8 md:gap-12">
//                 <div className="space-y-6 md:space-y-8">
//                   <div className="flex items-start gap-4 group cursor-pointer">
//                     <div className="bg-gradient-to-br from-purple-600 to-pink-500 p-3 rounded-lg transition-all duration-300 flex-shrink-0 shadow-lg group-hover:scale-110 group-hover:rotate-12">
//                       <Phone className="text-white" size={24} />
//                     </div>
//                     <div>
//                       <h3 className="font-bold text-base md:text-lg mb-1">Phone</h3>
//                       <p className="text-gray-600 text-sm md:text-base">+1 (555) 123-4567</p>
//                     </div>
//                   </div>
//                   <div className="flex items-start gap-4 group cursor-pointer">
//                     <div className="bg-gradient-to-br from-purple-600 to-pink-500 p-3 rounded-lg transition-all duration-300 flex-shrink-0 shadow-lg group-hover:scale-110 group-hover:rotate-12">
//                       <Mail className="text-white" size={24} />
//                     </div>
//                     <div>
//                       <h3 className="font-bold text-base md:text-lg mb-1">Email</h3>
//                       <p className="text-gray-600 text-sm md:text-base break-all">contact@medicare.com</p>
//                     </div>
//                   </div>
//                   <div className="flex items-start gap-4 group cursor-pointer">
//                     <div className="bg-gradient-to-br from-purple-600 to-pink-500 p-3 rounded-lg transition-all duration-300 flex-shrink-0 shadow-lg group-hover:scale-110 group-hover:rotate-12">
//                       <MapPin className="text-white" size={24} />
//                     </div>
//                     <div>
//                       <h3 className="font-bold text-base md:text-lg mb-1">Address</h3>
//                       <p className="text-gray-600 text-sm md:text-base">123 Healthcare Ave, Medical District, NY 10001</p>
//                     </div>
//                   </div>
//                 </div>
//                 <div className="bg-white/80 backdrop-blur-sm p-6 md:p-8 rounded-2xl shadow-lg border border-white/20">
//                   <div className="space-y-6">
//                     <div>
//                       <label className="block text-sm font-semibold mb-2">Name</label>
//                       <input
//                         type="text"
//                         value={formData.name}
//                         onChange={(e) => setFormData({ ...formData, name: e.target.value })}
//                         className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-purple-600 focus:outline-none transition-colors bg-white/50 backdrop-blur-sm"
//                         placeholder="Your name"
//                       />
//                     </div>
//                     <div>
//                       <label className="block text-sm font-semibold mb-2">Email</label>
//                       <input
//                         type="email"
//                         value={formData.email}
//                         onChange={(e) => setFormData({ ...formData, email: e.target.value })}
//                         className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-purple-600 focus:outline-none transition-colors bg-white/50 backdrop-blur-sm"
//                         placeholder="your@email.com"
//                       />
//                     </div>
//                     <div>
//                       <label className="block text-sm font-semibold mb-2">Message</label>
//                       <textarea
//                         value={formData.message}
//                         onChange={(e) => setFormData({ ...formData, message: e.target.value })}
//                         rows="4"
//                         className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-purple-600 focus:outline-none transition-colors resize-none bg-white/50 backdrop-blur-sm"
//                         placeholder="Your message..."
//                       ></textarea>
//                     </div>
//                     <button
//                       onClick={handleSubmit}
//                       className="w-full px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-500 text-white rounded-full font-semibold hover:shadow-2xl hover:shadow-purple-500/50 hover:scale-105 transition-all duration-300"
//                     >
//                       Send Message
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </section>
//         </>
//       )}

//       <footer className="bg-gradient-to-r from-purple-900 via-pink-900 to-orange-900 text-white py-12 px-4 sm:px-6 relative overflow-hidden">
//         <div className="absolute inset-0 opacity-10">
//           <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500 rounded-full blur-3xl"></div>
//           <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-pink-500 rounded-full blur-3xl"></div>
//         </div>
//         <div className="max-w-7xl mx-auto relative z-10">
//           <div className="grid md:grid-cols-4 gap-8 mb-8">
//             <div>
//               <div className="flex items-center gap-2 mb-4">
//                 <Heart size={32} className="animate-pulse" />
//                 <span className="text-2xl font-bold">MediCare</span>
//               </div>
//               <p className="text-gray-300 mb-4">Your trusted healthcare partner providing world-class medical services.</p>
//             </div>

//             <div>
//               <h3 className="text-lg font-bold mb-4">Quick Links</h3>
//               <ul className="space-y-2">
//                 <li><button onClick={() => setActivePage('home')} className="text-gray-300 hover:text-white transition-colors">Home</button></li>
//                 <li><button onClick={() => setActivePage('faqs')} className="text-gray-300 hover:text-white transition-colors">FAQs</button></li>
//                 <li><button onClick={() => setActivePage('hospitals')} className="text-gray-300 hover:text-white transition-colors">Find Hospitals</button></li>
//               </ul>
//             </div>

//             <div>
//               <h3 className="text-lg font-bold mb-4">Support</h3>
//               <ul className="space-y-2">
//                 <li><button onClick={() => setActivePage('help')} className="text-gray-300 hover:text-white transition-colors">Help Center</button></li>
//                 <li><button onClick={() => setActivePage('support')} className="text-gray-300 hover:text-white transition-colors">Contact Support</button></li>
//               </ul>
//             </div>

//             <div>
//               <h3 className="text-lg font-bold mb-4">Legal</h3>
//               <ul className="space-y-2">
//                 <li><button onClick={() => setActivePage('privacy')} className="text-gray-300 hover:text-white transition-colors">Privacy Policy</button></li>
//                 <li><button onClick={() => setActivePage('terms')} className="text-gray-300 hover:text-white transition-colors">Terms & Conditions</button></li>
//               </ul>
//             </div>
//           </div>

//           <div className="border-t border-white/20 pt-8 text-center">
//             <p className="text-gray-400 text-sm">© 2024 MediCare. All rights reserved.</p>
//           </div>
//         </div>
//       </footer>

//       <style>{`
//         * {
//           cursor: none !important;
//         }
        
//         @keyframes blob {
//           0%, 100% { transform: translate(0, 0) scale(1); }
//           25% { transform: translate(20px, -50px) scale(1.1); }
//           50% { transform: translate(-20px, 20px) scale(0.9); }
//           75% { transform: translate(50px, 50px) scale(1.05); }
//         }
        
//         .animate-blob {
//           animation: blob 7s infinite;
//         }
        
//         .animate-blob-delayed {
//           animation: blob 7s infinite;
//           animation-delay: 2s;
//         }
        
//         .animate-blob-more-delayed {
//           animation: blob 7s infinite;
//           animation-delay: 4s;
//         }
        
//         html {
//           scroll-behavior: smooth;
//         }
//       `}</style>
//     </div>
//   );
// };

// export default MedicalWebsite;

// // import React from "react";
// // import Home from "./pages/Home";


// // const App = () => {
// //   return <>
// //   <Home />
// //   </>;
// // };

// // export default App;



import React, { useEffect, useRef, useState } from 'react';
import { Menu, X, Phone, Mail, MapPin, Heart, Shield, Users, Award, ChevronRight, Activity } from 'lucide-react';

const MedicalWebsite = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [activePage, setActivePage] = useState('home');
  const horizontalSectionRef = useRef(null);
  const horizontalContainerRef = useRef(null);
  const cursorCanvasRef = useRef(null);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [openFaq, setOpenFaq] = useState(null);

  useEffect(() => {
    let gradientPosition = 0;
    let animationFrameId;
    
    const animateGradient = () => {
      gradientPosition += 0.3;
      if (gradientPosition > 100) gradientPosition = 0;
      
      document.body.style.background = `linear-gradient(-45deg, #3f51b1 0%, #5a55ae 13%, #7b5fac 25%, #8f6aae 38%, #a86aa4 50%, #cc6b8e 62%, #f18271 75%, #f3a469 87%, #f7c978 100%)`;
      document.body.style.backgroundSize = '400% 400%';
      document.body.style.backgroundPosition = `${gradientPosition}% ${gradientPosition}%`;
      
      animationFrameId = requestAnimationFrame(animateGradient);
    };
    
    animationFrameId = requestAnimationFrame(animateGradient);
    
    return () => {
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, []);

  useEffect(() => {
    const canvas = cursorCanvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const trail = [];
    const maxTrail = 30;
    let mouseX = 0;
    let mouseY = 0;
    let animationFrameId;

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      trail.push({ x: mouseX, y: mouseY, age: 0 });
      if (trail.length > maxTrail) trail.shift();
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < trail.length; i++) {
        const point = trail[i];
        const nextPoint = trail[i + 1];
        
        if (nextPoint) {
          const opacity = 1 - (point.age / maxTrail);
          const size = 3 * (1 - point.age / maxTrail);
          
          const gradient = ctx.createLinearGradient(point.x, point.y, nextPoint.x, nextPoint.y);
          gradient.addColorStop(0, `rgba(0, 0, 0, ${opacity * 0.8})`);
          gradient.addColorStop(1, `rgba(30, 30, 30, ${opacity * 0.6})`);
          
          ctx.strokeStyle = gradient;
          ctx.lineWidth = size;
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          
          ctx.beginPath();
          ctx.moveTo(point.x, point.y);
          
          if (i < trail.length - 2) {
            const xc = (point.x + nextPoint.x) / 2;
            const yc = (point.y + nextPoint.y) / 2;
            ctx.quadraticCurveTo(point.x, point.y, xc, yc);
          } else {
            ctx.lineTo(nextPoint.x, nextPoint.y);
          }
          
          ctx.stroke();
        }
        
        point.age++;
      }

      ctx.beginPath();
      ctx.arc(mouseX, mouseY, 6, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(0, 0, 0, 0.9)';
      ctx.fill();
      
      ctx.beginPath();
      ctx.arc(mouseX, mouseY, 10, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(50, 50, 50, 0.6)';
      ctx.lineWidth = 2;
      ctx.stroke();

      animationFrameId = requestAnimationFrame(animate);
    };

    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    animationFrameId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, []);

  useEffect(() => {
    const sections = document.querySelectorAll('section[id]');
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, { threshold: 0.3 });

    sections.forEach(section => observer.observe(section));

    const horizontalSection = horizontalSectionRef.current;
    const horizontalContainer = horizontalContainerRef.current;

    if (horizontalSection && horizontalContainer && window.innerWidth >= 768) {
      const scrollWidth = horizontalContainer.scrollWidth;
      const viewportWidth = window.innerWidth;
      const scrollDistance = scrollWidth - viewportWidth;

      let ticking = false;
      
      const handleScroll = () => {
        if (!ticking) {
          window.requestAnimationFrame(() => {
            const sectionTop = horizontalSection.offsetTop;
            const sectionHeight = horizontalSection.offsetHeight;
            const scrollY = window.scrollY;
            
            if (scrollY >= sectionTop && scrollY <= sectionTop + sectionHeight) {
              const progress = (scrollY - sectionTop) / sectionHeight;
              const translateX = -progress * scrollDistance;
              horizontalContainer.style.transform = `translateX(${translateX}px)`;
            }
            
            ticking = false;
          });
          ticking = true;
        }
      };

      window.addEventListener('scroll', handleScroll, { passive: true });
      
      return () => {
        window.removeEventListener('scroll', handleScroll);
        sections.forEach(section => observer.unobserve(section));
      };
    }

    return () => sections.forEach(section => observer.unobserve(section));
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you! Your message has been sent.');
    setFormData({ name: '', email: '', message: '' });
  };

  const services = [
    { icon: Heart, title: 'Cardiology', desc: 'Expert heart care and cardiovascular treatment' },
    { icon: Activity, title: 'Emergency Care', desc: '24/7 emergency medical services' },
    { icon: Shield, title: 'Preventive Care', desc: 'Comprehensive health screenings' },
    { icon: Users, title: 'Family Medicine', desc: 'Complete family healthcare solutions' }
  ];

  const medicines = [
    { name: 'Pain Relief', img: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&h=300&fit=crop', price: '$12.99', desc: 'Fast-acting relief' },
    { name: 'Vitamins', img: 'https://images.unsplash.com/photo-1550572017-edd951aa8f72?w=400&h=300&fit=crop', price: '$24.99', desc: 'Daily essentials' },
    { name: 'Antibiotics', img: 'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=400&h=300&fit=crop', price: '$18.99', desc: 'Prescription strength' },
    { name: 'Supplements', img: 'https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?w=400&h=300&fit=crop', price: '$29.99', desc: 'Health boosters' },
    { name: 'First Aid', img: 'https://images.unsplash.com/photo-1603398938378-e54eab446dde?w=400&h=300&fit=crop', price: '$15.99', desc: 'Emergency kit' },
    { name: 'Skincare', img: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400&h=300&fit=crop', price: '$34.99', desc: 'Dermatologist approved' },
    { name: 'Allergy Relief', img: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=400&h=300&fit=crop', price: '$16.99', desc: 'Seasonal support' },
    { name: 'Wellness Pack', img: 'https://images.unsplash.com/photo-1631549916768-4119b2e5f926?w=400&h=300&fit=crop', price: '$45.99', desc: 'Complete care' }
  ];

  const faqs = [
    { q: 'What are your operating hours?', a: 'We are open 24/7 for emergency services. Regular consultations are available Monday to Saturday, 9 AM to 8 PM.' },
    { q: 'Do you accept insurance?', a: 'Yes, we accept most major insurance plans. Please contact our billing department for specific coverage details.' },
    { q: 'How do I book an appointment?', a: 'You can book appointments through our website, mobile app, or by calling our helpline at +1 (555) 123-4567.' },
    { q: 'Do you provide home healthcare services?', a: 'Yes, we offer home healthcare services including nursing care, physiotherapy, and diagnostic services.' },
    { q: 'What should I bring for my first visit?', a: 'Please bring a valid ID, insurance card, list of current medications, and any previous medical records.' },
    { q: 'Do you have pharmacy services?', a: 'Yes, we have an in-house pharmacy with a wide range of medications available at competitive prices.' }
  ];

  const hospitals = [
    { name: 'MediCare Central Hospital', address: '123 Healthcare Ave, Medical District, NY 10001', distance: '0.5 km', specialties: 'Emergency, Cardiology, Surgery' },
    { name: 'City General Hospital', address: '456 Wellness Street, Downtown, NY 10002', distance: '1.2 km', specialties: 'General Medicine, Pediatrics' },
    { name: 'Advanced Medical Center', address: '789 Health Boulevard, Uptown, NY 10003', distance: '2.1 km', specialties: 'Oncology, Neurology, Orthopedics' },
    { name: 'Community Healthcare Hub', address: '321 Care Lane, Suburb, NY 10004', distance: '3.5 km', specialties: 'Family Medicine, Diagnostics' }
  ];

  return (
    <div className="relative min-h-screen" style={{ background: 'transparent' }}>
      <canvas
        ref={cursorCanvasRef}
        className="fixed top-0 left-0 pointer-events-none z-50"
        style={{ mixBlendMode: 'multiply' }}
      />

      <nav className="fixed top-0 w-full bg-white/60 backdrop-blur-xl z-40 shadow-lg border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2 group cursor-pointer" onClick={() => setActivePage('home')}>
            <div className="bg-gradient-to-r from-purple-600 to-pink-500 p-2 rounded-lg transition-all duration-300 group-hover:scale-110 group-hover:rotate-12">
              <Heart className="text-white" size={24} />
            </div>
            <span className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
              MediCare
            </span>
          </div>

          <div className="hidden md:flex gap-6 lg:gap-8">
            {['home', 'services', 'products', 'contact'].map(item => (
              <a
                key={item}
                href={activePage === 'home' ? `#${item}` : '#'}
                onClick={() => setActivePage('home')}
                className={`capitalize font-medium transition-all hover:text-purple-600 relative group ${
                  activeSection === item && activePage === 'home' ? 'text-purple-600' : 'text-gray-700'
                }`}
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-600 to-pink-500 transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
            <button onClick={() => setActivePage('faqs')} className="capitalize font-medium transition-all hover:text-purple-600">FAQs</button>
            <button onClick={() => setActivePage('hospitals')} className="capitalize font-medium transition-all hover:text-purple-600">Hospitals</button>
          </div>

          <button className="md:hidden p-2 hover:bg-purple-50 rounded-lg transition-colors" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden bg-white/90 backdrop-blur-lg border-t">
            {['home', 'services', 'products', 'contact'].map(item => (
              <a
                key={item}
                href={`#${item}`}
                onClick={() => { setMenuOpen(false); setActivePage('home'); }}
                className="block px-6 py-3 capitalize hover:bg-purple-50 transition-colors"
              >
                {item}
              </a>
            ))}
            <button onClick={() => { setActivePage('faqs'); setMenuOpen(false); }} className="block w-full text-left px-6 py-3 capitalize hover:bg-purple-50 transition-colors">FAQs</button>
            <button onClick={() => { setActivePage('hospitals'); setMenuOpen(false); }} className="block w-full text-left px-6 py-3 capitalize hover:bg-purple-50 transition-colors">Hospitals</button>
            <button onClick={() => { setActivePage('help'); setMenuOpen(false); }} className="block w-full text-left px-6 py-3 capitalize hover:bg-purple-50 transition-colors">Help</button>
            <button onClick={() => { setActivePage('support'); setMenuOpen(false); }} className="block w-full text-left px-6 py-3 capitalize hover:bg-purple-50 transition-colors">Support</button>
          </div>
        )}
      </nav>

      {activePage === 'home' && (
        <>
          <section id="home" className="min-h-screen flex items-center pt-20 px-4 sm:px-6 relative overflow-hidden">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <div className="absolute top-20 left-10 w-72 h-72 bg-purple-400/30 rounded-full blur-3xl animate-blob"></div>
              <div className="absolute top-40 right-10 w-96 h-96 bg-pink-400/30 rounded-full blur-3xl animate-blob-delayed"></div>
              <div className="absolute bottom-20 left-1/2 w-80 h-80 bg-orange-400/30 rounded-full blur-3xl animate-blob-more-delayed"></div>
            </div>
            
            <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8 md:gap-12 items-center w-full relative z-10">
              <div className="space-y-6">
                <div className="inline-block px-4 py-2 bg-gradient-to-r from-purple-100 to-pink-100 rounded-full text-purple-700 font-semibold text-xs sm:text-sm backdrop-blur-sm shadow-lg">
                  ✨ Trusted Healthcare Partner
                </div>
                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
                  Your Health,
                  <span className="bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 bg-clip-text text-transparent"> Our Priority</span>
                </h1>
                <p className="text-gray-700 text-base sm:text-lg md:text-xl">
                  Experience world-class medical care with compassionate professionals dedicated to your wellbeing.
                </p>
                <div className="flex gap-3 sm:gap-4 flex-wrap">
                  <button className="px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-purple-600 to-pink-500 text-white rounded-full font-semibold hover:shadow-2xl hover:shadow-purple-500/50 hover:scale-105 transition-all flex items-center gap-2 text-sm sm:text-base">
                    Book Appointment <ChevronRight size={20} />
                  </button>
                  <button className="px-6 sm:px-8 py-3 sm:py-4 border-2 border-purple-600 text-purple-600 rounded-full font-semibold hover:bg-purple-600 hover:text-white transition-all text-sm sm:text-base">
                    Learn More
                  </button>
                </div>
              </div>
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-500 rounded-3xl blur-3xl opacity-30 animate-pulse"></div>
                <img
                  src="https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=600&h=700&fit=crop"
                  alt="Healthcare"
                  className="relative rounded-3xl shadow-2xl hover:scale-105 hover:rotate-2 transition-all duration-500 w-full"
                />
              </div>
            </div>
          </section>

          <section id="services" className="min-h-screen flex items-center px-4 sm:px-6 py-20 relative">
            <div className="max-w-7xl mx-auto w-full relative z-10">
              <div className="text-center mb-12 md:mb-16">
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
                  Our Services
                </h2>
                <p className="text-gray-700 text-base sm:text-lg">Comprehensive healthcare solutions for you and your family</p>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
                {services.map((service, i) => (
                  <div
                    key={i}
                    className="bg-white/80 backdrop-blur-sm p-6 md:p-8 rounded-2xl shadow-lg hover:shadow-2xl hover:shadow-purple-500/30 transition-all hover:-translate-y-3 group cursor-pointer border border-white/20"
                  >
                    <div className="bg-gradient-to-br from-purple-600 to-pink-500 w-14 h-14 md:w-16 md:h-16 rounded-2xl flex items-center justify-center mb-4 md:mb-6 transition-all duration-300 shadow-lg group-hover:scale-110 group-hover:rotate-12">
                      <service.icon className="text-white" size={28} />
                    </div>
                    <h3 className="text-lg md:text-xl font-bold mb-3 group-hover:text-purple-600 transition-colors">{service.title}</h3>
                    <p className="text-gray-600 text-sm md:text-base">{service.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section 
            id="products" 
            ref={horizontalSectionRef}
            className="hidden md:block relative"
            style={{ height: '300vh' }}
          >
            <div className="sticky top-0 h-screen flex items-center overflow-hidden">
              <div className="w-full">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-6 md:mb-8">
                  <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-3 md:mb-4 bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 bg-clip-text text-transparent">
                    Our Products
                  </h2>
                  <p className="text-gray-700 text-base md:text-lg">Scroll down to explore our medicine collection →</p>
                </div>
                <div 
                  ref={horizontalContainerRef}
                  className="flex gap-4 md:gap-6 px-4 sm:px-6 transition-transform duration-100 ease-out will-change-transform"
                >
                  {medicines.map((med, i) => (
                    <div
                      key={i}
                      className="min-w-[280px] md:min-w-[320px] lg:min-w-[350px] bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg overflow-hidden group cursor-pointer flex-shrink-0 hover:shadow-2xl hover:shadow-pink-500/40 transition-all duration-300 border border-white/20"
                    >
                      <div className="relative overflow-hidden h-48 md:h-56 lg:h-64">
                        <img
                          src={med.img}
                          alt={med.name}
                          className="w-full h-full object-cover transition-all duration-700 group-hover:scale-125 group-hover:rotate-3"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-purple-600/80 via-pink-500/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"></div>
                        <div className="absolute bottom-3 md:bottom-4 left-3 md:left-4 text-white opacity-0 transition-all duration-300 transform translate-y-4 group-hover:opacity-100 group-hover:translate-y-0">
                          <p className="text-xs md:text-sm font-medium">{med.desc}</p>
                        </div>
                      </div>
                      <div className="p-4 md:p-5 lg:p-6">
                        <h3 className="text-lg md:text-xl font-bold mb-2 group-hover:text-purple-600 transition-colors">{med.name}</h3>
                        <div className="flex justify-between items-center gap-2">
                          <span className="text-xl md:text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">{med.price}</span>
                          <button className="px-4 md:px-6 py-2 bg-gradient-to-r from-purple-600 to-pink-500 text-white rounded-full hover:shadow-lg hover:shadow-purple-500/50 hover:scale-110 transition-all duration-300 text-sm md:text-base whitespace-nowrap">
                            Add to Cart
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section className="md:hidden py-20 px-4 sm:px-6">
            <div className="max-w-7xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl sm:text-4xl font-bold mb-4 bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 bg-clip-text text-transparent">
                  Our Products
                </h2>
                <p className="text-gray-700 text-base sm:text-lg">Quality medicines for your health needs</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {medicines.map((med, i) => (
                  <div
                    key={i}
                    className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg overflow-hidden group cursor-pointer hover:shadow-2xl hover:shadow-pink-500/40 transition-all duration-300 border border-white/20"
                  >
                    <div className="relative overflow-hidden h-48 sm:h-56">
                      <img
                        src={med.img}
                        alt={med.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-purple-600/70 via-pink-500/30 to-transparent"></div>
                      <div className="absolute bottom-3 left-3 text-white">
                        <p className="text-sm font-medium">{med.desc}</p>
                      </div>
                    </div>
                    <div className="p-5">
                      <h3 className="text-lg font-bold mb-3 group-hover:text-purple-600 transition-colors">{med.name}</h3>
                      <div className="flex justify-between items-center">
                        <span className="text-xl font-bold bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">{med.price}</span>
                        <button className="px-5 py-2 bg-gradient-to-r from-purple-600 to-pink-500 text-white rounded-full hover:shadow-lg hover:scale-105 transition-all duration-300 text-sm">
                          Add to Cart
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section id="contact" className="min-h-screen flex items-center px-4 sm:px-6 py-20 relative">
            <div className="max-w-7xl mx-auto w-full relative z-10">
              <div className="text-center mb-12 md:mb-16">
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
                  Get In Touch
                </h2>
                <p className="text-gray-700 text-base sm:text-lg">We are here to help you with any questions</p>
              </div>
              <div className="grid md:grid-cols-2 gap-8 md:gap-12">
                <div className="space-y-6 md:space-y-8">
                  <div className="flex items-start gap-4 group cursor-pointer">
                    <div className="bg-gradient-to-br from-purple-600 to-pink-500 p-3 rounded-lg transition-all duration-300 flex-shrink-0 shadow-lg group-hover:scale-110 group-hover:rotate-12">
                      <Phone className="text-white" size={24} />
                    </div>
                    <div>
                      <h3 className="font-bold text-base md:text-lg mb-1">Phone</h3>
                      <p className="text-gray-600 text-sm md:text-base">+1 (555) 123-4567</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 group cursor-pointer">
                    <div className="bg-gradient-to-br from-purple-600 to-pink-500 p-3 rounded-lg transition-all duration-300 flex-shrink-0 shadow-lg group-hover:scale-110 group-hover:rotate-12">
                      <Mail className="text-white" size={24} />
                    </div>
                    <div>
                      <h3 className="font-bold text-base md:text-lg mb-1">Email</h3>
                      <p className="text-gray-600 text-sm md:text-base break-all">contact@medicare.com</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 group cursor-pointer">
                    <div className="bg-gradient-to-br from-purple-600 to-pink-500 p-3 rounded-lg transition-all duration-300 flex-shrink-0 shadow-lg group-hover:scale-110 group-hover:rotate-12">
                      <MapPin className="text-white" size={24} />
                    </div>
                    <div>
                      <h3 className="font-bold text-base md:text-lg mb-1">Address</h3>
                      <p className="text-gray-600 text-sm md:text-base">123 Healthcare Ave, Medical District, NY 10001</p>
                    </div>
                  </div>
                </div>
                <div className="bg-white/80 backdrop-blur-sm p-6 md:p-8 rounded-2xl shadow-lg border border-white/20">
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-semibold mb-2">Name</label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-purple-600 focus:outline-none transition-colors bg-white/50 backdrop-blur-sm"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2">Email</label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-purple-600 focus:outline-none transition-colors bg-white/50 backdrop-blur-sm"
                        placeholder="your@email.com"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2">Message</label>
                      <textarea
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        rows="4"
                        className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-purple-600 focus:outline-none transition-colors resize-none bg-white/50 backdrop-blur-sm"
                        placeholder="Your message..."
                      ></textarea>
                    </div>
                    <button
                      onClick={handleSubmit}
                      className="w-full px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-500 text-white rounded-full font-semibold hover:shadow-2xl hover:shadow-purple-500/50 hover:scale-105 transition-all duration-300"
                    >
                      Send Message
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </>
      )}

      {activePage === 'faqs' && (
        <section className="min-h-screen pt-32 pb-20 px-4 sm:px-6">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent text-center">
              Frequently Asked Questions
            </h1>
            <p className="text-center text-gray-700 mb-12 text-lg">Find answers to common questions about our services</p>
            
            <div className="space-y-4">
              {faqs.map((faq, i) => (
                <div key={i} className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20 overflow-hidden">
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full px-6 py-5 text-left flex justify-between items-center hover:bg-purple-50/50 transition-colors"
                  >
                    <span className="font-bold text-lg text-gray-800">{faq.q}</span>
                    <ChevronRight className={`transform transition-transform ${openFaq === i ? 'rotate-90' : ''}`} />
                  </button>
                  {openFaq === i && (
                    <div className="px-6 pb-5 text-gray-600">
                      {faq.a}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {activePage === 'hospitals' && (
        <section className="min-h-screen pt-32 pb-20 px-4 sm:px-6">
          <div className="max-w-6xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent text-center">
              Hospitals Near You
            </h1>
            <p className="text-center text-gray-700 mb-12 text-lg">Find the nearest healthcare facilities</p>
            
            <div className="grid md:grid-cols-2 gap-6">
              {hospitals.map((hospital, i) => (
                <div key={i} className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-white/20 hover:shadow-2xl hover:shadow-purple-500/30 transition-all">
                  <h3 className="text-xl font-bold mb-3 text-purple-600">{hospital.name}</h3>
                  <div className="space-y-2 text-gray-600">
                    <p className="flex items-start gap-2">
                      <MapPin size={18} className="flex-shrink-0 mt-1 text-purple-500" />
                      <span>{hospital.address}</span>
                    </p>
                    <p className="font-semibold text-gray-700">Distance: {hospital.distance}</p>
                    <p className="text-sm">Specialties: {hospital.specialties}</p>
                  </div>
                  <button className="mt-4 px-6 py-2 bg-gradient-to-r from-purple-600 to-pink-500 text-white rounded-full hover:shadow-lg hover:scale-105 transition-all">
                    Get Directions
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <footer className="bg-gradient-to-r from-purple-900 via-pink-900 to-orange-900 text-white py-12 px-4 sm:px-6 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-pink-500 rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Heart size={32} className="animate-pulse" />
                <span className="text-2xl font-bold">MediCare</span>
              </div>
              <p className="text-gray-300 mb-4">Your trusted healthcare partner providing world-class medical services.</p>
            </div>
            
            <div>
              <h3 className="text-lg font-bold mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li><button onClick={() => setActivePage('home')} className="text-gray-300 hover:text-white transition-colors">Home</button></li>
                <li><button onClick={() => setActivePage('faqs')} className="text-gray-300 hover:text-white transition-colors">FAQs</button></li>
                <li><button onClick={() => setActivePage('hospitals')} className="text-gray-300 hover:text-white transition-colors">Find Hospitals</button></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-bold mb-4">Support</h3>
              <ul className="space-y-2">
                <li><button onClick={() => setActivePage('help')} className="text-gray-300 hover:text-white transition-colors">Help Center</button></li>
                <li><button onClick={() => setActivePage('support')} className="text-gray-300 hover:text-white transition-colors">Contact Support</button></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-bold mb-4">Legal</h3>
              <ul className="space-y-2">
                <li><button onClick={() => setActivePage('privacy')} className="text-gray-300 hover:text-white transition-colors">Privacy Policy</button></li>
                <li><button onClick={() => setActivePage('terms')} className="text-gray-300 hover:text-white transition-colors">Terms & Conditions</button></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-white/20 pt-8 text-center">
            <p className="text-gray-400 text-sm">© 2024 MediCare. All rights reserved.</p>
          </div>
        </div>
      </footer>

      <style>{`
        * {
          cursor: none !important;
        }
        
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          25% { transform: translate(20px, -50px) scale(1.1); }
          50% { transform: translate(-20px, 20px) scale(0.9); }
          75% { transform: translate(50px, 50px) scale(1.05); }
        }
        
        .animate-blob {
          animation: blob 7s infinite;
        }
        
        .animate-blob-delayed {
          animation: blob 7s infinite;
          animation-delay: 2s;
        }
        
        .animate-blob-more-delayed {
          animation: blob 7s infinite;
          animation-delay: 4s;
        }
        
        html {
          scroll-behavior: smooth;
        }
      `}</style>
    </div>
  );
};

export default MedicalWebsite;