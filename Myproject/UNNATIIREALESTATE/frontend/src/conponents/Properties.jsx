// import React from "react";
// import { MapPin } from "lucide-react";
// import { Link } from "react-router-dom"; // ✅ Import Link
// import shiv from "../assets/shiv.jpg";
// import ENCLAVE from "../assets/ENCLAVE.jpg";
// import RESIDENCY from "../assets/RESIDENCY.png";
// import GOVINDAM from "../assets/GOVINDAM.png";

// const properties = [
//   {
//     id: 1,
//     title: "UNNATII SHIV VILAS",
//     location: "Mansarover Extension",
//     price: "₹1.64 Cr Onwards",
//     size: "2417 - 3149 Sq Ft",
//     bhk: "3 & 4 BHK Flats",
//     tag: "New Launch",
//     image: shiv,
//     ExploreMore: "/Unnatii-shiv-vilas",
//   },
//   {
//     id: 2,
//     title: "UNNATII ENCLAVE",
//     location: "Tonk Road",
//     price: "₹93.82 Lacs Onwards",
//     size: "1705 - 2619 Sq Ft",
//     bhk: "3 & 4 BHK Flats",
//     tag: "Bookings Open",
//     image: ENCLAVE,
//     ExploreMore: "/Unnatii-enclave",
//   },
//   {
//     id: 3,
//     title: "UNNATII RESIDENCY",
//     location: "Patrakar Colony",
//     price: "₹78.50 Lacs Onwards",
//     size: "1200 - 2000 Sq Ft",
//     bhk: "2 & 3 BHK Flats",
//     tag: "Ready to Move",
//     image: RESIDENCY,
//     ExploreMore: "/Unnatii-residency",
//   },
//   {
//     id: 4,
//     title: "GOVINDAM",
//     location: "Jagatpura",
//     price: "₹1.10 Cr Onwards",
//     size: "2000 - 2800 Sq Ft",
//     bhk: "3 BHK Flats",
//     tag: "Luxury",
//     image: GOVINDAM,
//     ExploreMore: "/Unnatii-govindam",
//   },
//   {
//     id: 5,
//     title: "UNNATII Panache",
//     location: "Ajmer Road",
//     price: "₹65 Lacs Onwards",
//     size: "1000 - 1800 Sq Ft",
//     bhk: "2 & 3 BHK Flats",
//     tag: "Hot Deal",
//     image: shiv,
//     ExploreMore: "/Unnatii-panache",
//   },
//   {
//     id: 6,
//     title: "UNNATII Elanza",
//     location: "JLN Marg",
//     price: "₹1.85 Cr Onwards",
//     size: "2500 - 3500 Sq Ft",
//     bhk: "3 & 4 BHK Flats",
//     tag: "Premium",
//     image: ENCLAVE,
//     ExploreMore: "/Unnatii-elanza",
//   },
// ];

// export default function Properties() {
//   return (
//     <section className="py-10 px-6 bg-gray-50">
//       <h2 className="text-3xl font-bold text-center mb-8">
//         Featured Properties
//       </h2>
//       <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
//         {properties.map((property) => (
//           <div
//             key={property.id}
//             className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition"
//           >
//             {/* Property Image */}
//             <div className="relative">
//               <img
//                 src={property.image}
//                 alt={property.title}
//                 className="w-full h-56 object-cover"
//               />
//               <span className="absolute top-3 left-3 bg-indigo-600 text-white text-xs px-3 py-1 rounded-full">
//                 {property.tag}
//               </span>
//             </div>

//             {/* Property Details */}
//             <div className="p-5">
//               <h3 className="text-xl font-semibold">{property.title}</h3>
//               <p className="flex items-center text-gray-500 mt-1">
//                 <MapPin size={16} className="mr-1" /> {property.location}
//               </p>
//               <p className="text-gray-700 mt-2">
//                 Price: <span className="font-semibold">{property.price}</span>
//               </p>
//               <p className="text-gray-700">
//                 Size: <span className="font-semibold">{property.size}</span>
//               </p>
//               <p className="text-gray-700">{property.bhk}</p>

//               {/* Buttons */}
//               <div className="flex gap-3 mt-4">
//                 <Link
//                   to={property.ExploreMore}
//                   className="flex-1 bg-indigo-600 text-white py-2 rounded-md font-medium text-center hover:bg-indigo-700 transition"
//                 >
//                   Explore More
//                 </Link>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// }
import React, { useState } from "react";
import { MapPin, X, Home, Ruler, Bed, CheckCircle } from "lucide-react";

const properties = [
  {
    id: 1,
    title: "UNNATII SHIV VILAS",
    location: "Mansarover Extension",
    price: "₹1.64 Cr Onwards",
    size: "2417 - 3149 Sq Ft",
    bhk: "3 & 4 BHK Flats",
    tag: "New Launch",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
    description: "Experience luxury living in the heart of Mansarover Extension with premium amenities and world-class architecture.",
    amenities: ["Swimming Pool", "Gym", "Clubhouse", "24/7 Security", "Power Backup", "Parking"],
    possessionDate: "Dec 2025"
  },
  {
    id: 2,
    title: "UNNATII ENCLAVE",
    location: "Tonk Road",
    price: "₹93.82 Lacs Onwards",
    size: "1705 - 2619 Sq Ft",
    bhk: "3 & 4 BHK Flats",
    tag: "Bookings Open",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
    description: "Modern living spaces designed for comfort and convenience, located in the prime area of Tonk Road.",
    amenities: ["Children's Play Area", "Landscape Garden", "Gym", "Security", "Lift", "Parking"],
    possessionDate: "Jun 2026"
  },
  {
    id: 3,
    title: "UNNATII RESIDENCY",
    location: "Patrakar Colony",
    price: "₹78.50 Lacs Onwards",
    size: "1200 - 2000 Sq Ft",
    bhk: "2 & 3 BHK Flats",
    tag: "Ready to Move",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
    description: "Move in immediately to your dream home with all modern amenities and excellent connectivity.",
    amenities: ["Jogging Track", "Community Hall", "Gym", "Security", "Vastu Compliant", "Green Spaces"],
    possessionDate: "Ready to Move"
  },
  {
    id: 4,
    title: "GOVINDAM",
    location: "Jagatpura",
    price: "₹1.10 Cr Onwards",
    size: "2000 - 2800 Sq Ft",
    bhk: "3 BHK Flats",
    tag: "Luxury",
    image: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=800&q=80",
    description: "Luxury redefined with spacious apartments and premium finishes in the upscale Jagatpura locality.",
    amenities: ["Infinity Pool", "Spa", "Premium Gym", "Concierge", "Smart Homes", "Valet Parking"],
    possessionDate: "Mar 2026"
  },
  {
    id: 5,
    title: "UNNATII Panache",
    location: "Ajmer Road",
    price: "₹65 Lacs Onwards",
    size: "1000 - 1800 Sq Ft",
    bhk: "2 & 3 BHK Flats",
    tag: "Hot Deal",
    image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=80",
    description: "Affordable luxury with excellent location advantage on Ajmer Road, perfect for first-time home buyers.",
    amenities: ["Indoor Games", "Garden", "Gym", "Security", "Rainwater Harvesting", "Parking"],
    possessionDate: "Sep 2025"
  },
  {
    id: 6,
    title: "UNNATII Elanza",
    location: "JLN Marg",
    price: "₹1.85 Cr Onwards",
    size: "2500 - 3500 Sq Ft",
    bhk: "3 & 4 BHK Flats",
    tag: "Premium",
    image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80",
    description: "Ultra-premium residences on JLN Marg offering unparalleled luxury and exclusive lifestyle amenities.",
    amenities: ["Rooftop Pool", "Banquet Hall", "Theater", "Concierge", "EV Charging", "Premium Security"],
    possessionDate: "Dec 2026"
  },
];

export default function Properties() {
  const [selectedProperty, setSelectedProperty] = useState(null);

  return (
    <section className="py-10 px-6 bg-gray-50 min-h-screen">
      <h2 className="text-3xl font-bold text-center mb-8">
        Featured Properties
      </h2>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto">
        {properties.map((property) => (
          <div
            key={property.id}
            onClick={() => setSelectedProperty(property)}
            className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 cursor-pointer group"
          >
            {/* Property Image with Zoom Effect */}
            <div className="relative overflow-hidden">
              <img
                src={property.image}
                alt={property.title}
                className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <span className="absolute top-3 left-3 bg-indigo-600 text-white text-xs px-3 py-1 rounded-full shadow-lg transition-all duration-300 group-hover:bg-indigo-700 group-hover:scale-105">
                {property.tag}
              </span>
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>

            {/* Property Details */}
            <div className="p-5">
              <h3 className="text-xl font-semibold transition-colors duration-300 group-hover:text-indigo-600">
                {property.title}
              </h3>
              <p className="flex items-center text-gray-500 mt-1 transition-colors duration-300 group-hover:text-gray-700">
                <MapPin size={16} className="mr-1" /> {property.location}
              </p>
              <p className="text-gray-700 mt-2">
                Price: <span className="font-semibold">{property.price}</span>
              </p>
              <p className="text-gray-700">
                Size: <span className="font-semibold">{property.size}</span>
              </p>
              <p className="text-gray-700">{property.bhk}</p>

              <div className="mt-4">
                <button className="w-full bg-indigo-600 text-white py-2 rounded-md font-medium hover:bg-indigo-700 transition-all duration-300 hover:shadow-lg transform hover:scale-105 active:scale-95">
                  Explore More
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Expanded Modal */}
      {selectedProperty && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl transform transition-all duration-300 animate-slideUp">
            {/* Close Button */}
            <button
              onClick={() => setSelectedProperty(null)}
              className="absolute top-4 right-4 bg-white rounded-full p-2 shadow-lg hover:bg-gray-100 transition-all z-10"
            >
              <X size={24} />
            </button>

            {/* Property Image */}
            <div className="relative h-80 overflow-hidden">
              <img
                src={selectedProperty.image}
                alt={selectedProperty.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <span className="absolute top-4 left-4 bg-indigo-600 text-white px-4 py-2 rounded-full shadow-lg">
                {selectedProperty.tag}
              </span>
              <div className="absolute bottom-6 left-6 text-white">
                <h2 className="text-3xl font-bold">{selectedProperty.title}</h2>
                <p className="flex items-center mt-2 text-lg">
                  <MapPin size={20} className="mr-2" /> {selectedProperty.location}
                </p>
              </div>
            </div>

            {/* Property Details */}
            <div className="p-8">
              {/* Key Info Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div className="bg-indigo-50 p-4 rounded-lg">
                  <Home className="text-indigo-600 mb-2" size={24} />
                  <p className="text-sm text-gray-600">Type</p>
                  <p className="font-semibold">{selectedProperty.bhk}</p>
                </div>
                <div className="bg-indigo-50 p-4 rounded-lg">
                  <Ruler className="text-indigo-600 mb-2" size={24} />
                  <p className="text-sm text-gray-600">Size</p>
                  <p className="font-semibold text-sm">{selectedProperty.size}</p>
                </div>
                <div className="bg-indigo-50 p-4 rounded-lg">
                  <Bed className="text-indigo-600 mb-2" size={24} />
                  <p className="text-sm text-gray-600">Price</p>
                  <p className="font-semibold text-sm">{selectedProperty.price}</p>
                </div>
                <div className="bg-indigo-50 p-4 rounded-lg">
                  <CheckCircle className="text-indigo-600 mb-2" size={24} />
                  <p className="text-sm text-gray-600">Possession</p>
                  <p className="font-semibold text-sm">{selectedProperty.possessionDate}</p>
                </div>
              </div>

              {/* Description */}
              <div className="mb-6">
                <h3 className="text-xl font-bold mb-3">About This Property</h3>
                <p className="text-gray-700 leading-relaxed">{selectedProperty.description}</p>
              </div>

              {/* Amenities */}
              <div className="mb-6">
                <h3 className="text-xl font-bold mb-3">Amenities</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {selectedProperty.amenities.map((amenity, index) => (
                    <div key={index} className="flex items-center text-gray-700">
                      <CheckCircle size={18} className="text-green-500 mr-2" />
                      <span>{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 mt-8">
                <button className="flex-1 bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-all">
                  Schedule Visit
                </button>
                <button className="flex-1 border-2 border-indigo-600 text-indigo-600 py-3 rounded-lg font-semibold hover:bg-indigo-50 transition-all">
                  Contact Agent
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        @keyframes slideUp {
          from {
            transform: translateY(50px);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
        .animate-slideUp {
          animation: slideUp 0.3s ease-out;
        }
      `}</style>
    </section>
  );
}
