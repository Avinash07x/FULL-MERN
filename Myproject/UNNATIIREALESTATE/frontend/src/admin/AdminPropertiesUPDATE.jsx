import React, { useState, useEffect } from "react";
import { Save, Edit } from "lucide-react";

export default function AdminPropertiesUPDATE({ property }) {
  // Pre-fill form with property data (received as prop)
  const [formData, setFormData] = useState(property || {});

  useEffect(() => {
    if (property) setFormData(property);
  }, [property]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleUpdate = (e) => {
    e.preventDefault();
    console.log("Updated Property:", formData);
    alert("Property Updated Successfully ✅");
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-6 mt-12">
      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-2xl p-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-8 flex items-center">
          <Edit className="w-6 h-6 mr-2 text-blue-600" /> Update Property
        </h2>

        <form onSubmit={handleUpdate} className="space-y-6">
          {/* Title */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Property Title
            </label>
            <input
              type="text"
              name="title"
              value={formData.title || ""}
              onChange={handleChange}
              className="w-full border rounded-lg px-4 py-3"
              required
            />
          </div>

          {/* Location */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Location
            </label>
            <input
              type="text"
              name="location"
              value={formData.location || ""}
              onChange={handleChange}
              className="w-full border rounded-lg px-4 py-3"
              required
            />
          </div>

          {/* Size & Price */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Size
              </label>
              <input
                type="text"
                name="size"
                value={formData.size || ""}
                onChange={handleChange}
                className="w-full border rounded-lg px-4 py-3"
              />
            </div>
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Price
              </label>
              <input
                type="number"
                name="price"
                value={formData.price || ""}
                onChange={handleChange}
                className="w-full border rounded-lg px-4 py-3"
              />
            </div>
          </div>

          {/* RERA */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              RERA Number
            </label>
            <input
              type="text"
              name="rera"
              value={formData.rera || ""}
              onChange={handleChange}
              className="w-full border rounded-lg px-4 py-3"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Description
            </label>
            <textarea
              name="description"
              value={formData.description || ""}
              onChange={handleChange}
              rows="4"
              className="w-full border rounded-lg px-4 py-3"
            />
          </div>

          {/* Update Button */}
          <button
            type="submit"
            className="flex items-center justify-center bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-3 rounded-xl transition"
          >
            <Save className="w-5 h-5 mr-2" /> Update Property
          </button>
        </form>
      </div>
    </div>
  );
}
