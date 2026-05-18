import React, { useState } from "react";
import { Upload, Save, X } from "lucide-react";

export default function AdminPropertiesADD() {
  const [formData, setFormData] = useState({
    title: "",
    location: "",
    size: "",
    price: "",
    rera: "",
    description: "",
  });

  const [image, setImage] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) setImage(URL.createObjectURL(file));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Property Added:", formData);
    alert("Property Added Successfully ✅");
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-6 mt-12">
      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-2xl p-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-8">
          Add New Property
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Property Title */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Property Title
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter property title"
              className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500"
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
              value={formData.location}
              onChange={handleChange}
              placeholder="Enter location"
              className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          {/* Size & Price */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Size (sq. yards)
              </label>
              <input
                type="text"
                name="size"
                value={formData.size}
                onChange={handleChange}
                placeholder="e.g. 120 sq yards"
                className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Price (₹)
              </label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                placeholder="e.g. 1500000"
                className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* RERA No */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              RERA Number
            </label>
            <input
              type="text"
              name="rera"
              value={formData.rera}
              onChange={handleChange}
              placeholder="Enter RERA Number"
              className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Enter property description"
              rows="4"
              className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Image Upload */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Upload Image
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
              id="propertyImage"
            />
            <label
              htmlFor="propertyImage"
              className="flex items-center justify-center border-2 border-dashed border-gray-300 rounded-lg p-6 cursor-pointer hover:border-blue-500 transition"
            >
              <Upload className="w-6 h-6 text-gray-500 mr-2" />
              <span className="text-gray-500">Choose Image</span>
            </label>
            {image && (
              <div className="mt-4 relative w-48">
                <img
                  src={image}
                  alt="Preview"
                  className="w-full h-32 object-cover rounded-lg shadow"
                />
                <button
                  type="button"
                  onClick={() => setImage(null)}
                  className="absolute top-2 right-2 bg-red-600 text-white p-1 rounded-full"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-xl transition"
          >
            <Save className="w-5 h-5 mr-2" /> Save Property
          </button>
        </form>
      </div>
    </div>
  );
}
