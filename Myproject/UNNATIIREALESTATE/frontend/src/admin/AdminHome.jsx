import React, { useState } from "react";
import {
  Home,
  Building,
  LogOut,
  Image as ImageIcon,
  MessageSquare,
  Plus,
  Edit,
  Trash,
} from "lucide-react";
import { Link } from "react-router-dom";

export default function AdminHome() {
  const [activeTab, setActiveTab] = useState("dashboard");

  // Mock Data
  const [properties, setProperties] = useState([
    { id: 1, name: "Govindam Infotech City", type: "Studio Apartments", img: "https://via.placeholder.com/200x120?text=Govindam" },
    { id: 2, name: "Unnatii Enclave", type: "Plots", img: "https://via.placeholder.com/200x120?text=Enclave" },
    { id: 3, name: "Premium Heights", type: "Apartments", img: "https://via.placeholder.com/200x120?text=Heights" },
  ]);

  const [gallery, setGallery] = useState([
    { id: 1, url: "https://via.placeholder.com/150", name: "Image 1" },
    { id: 2, url: "https://via.placeholder.com/150", name: "Image 2" },
    { id: 3, url: "https://via.placeholder.com/150", name: "Image 3" },
  ]);

  const [replies, setReplies] = useState([
    { id: 1, email: "user1@example.com", message: "I am interested in Govindam", read: false },
    { id: 2, email: "user2@example.com", message: "Can you share brochure?", read: true },
    { id: 3, email: "user3@example.com", message: "Is EMI available?", read: false },
  ]);

  const stats = {
    totalProperties: properties.length,
    totalGallery: gallery.length,
    totalMessages: replies.length,
  };

  return (
    <div className="min-h-screen bg-gray-50 flex mt-16">
      {/* Sidebar */}
      <div className="w-64 bg-slate-800 text-white flex-shrink-0">
        <div className="p-6">
          <h1 className="text-xl font-bold flex items-center">
            Admin Panel <span className="ml-2 text-purple-300">👤</span>
          </h1>
        </div>

        <nav className="mt-4">
          <div className="space-y-1 px-4">
            <button onClick={() => setActiveTab("dashboard")}
              className={`w-full flex items-center px-2 py-2 text-sm font-medium rounded-md ${activeTab === "dashboard" ? "bg-slate-700 text-white" : "text-gray-300 hover:bg-slate-700 hover:text-white"}`}>
              <Home className="mr-3 h-4 w-4" /> Dashboard
            </button>

            <button onClick={() => setActiveTab("property")}
              className={`w-full flex items-center px-2 py-2 text-sm font-medium rounded-md ${activeTab === "property" ? "bg-slate-700 text-white" : "text-gray-300 hover:bg-slate-700 hover:text-white"}`}>
              <Building className="mr-3 h-4 w-4" /> Manage Property
            </button>

            <button onClick={() => setActiveTab("gallery")}
              className={`w-full flex items-center px-2 py-2 text-sm font-medium rounded-md ${activeTab === "gallery" ? "bg-slate-700 text-white" : "text-gray-300 hover:bg-slate-700 hover:text-white"}`}>
              <ImageIcon className="mr-3 h-4 w-4" /> Manage Gallery
            </button>

            <button onClick={() => setActiveTab("reply")}
              className={`w-full flex items-center px-2 py-2 text-sm font-medium rounded-md ${activeTab === "reply" ? "bg-slate-700 text-white" : "text-gray-300 hover:bg-slate-700 hover:text-white"}`}>
              <MessageSquare className="mr-3 h-4 w-4" /> Manage Reply
            </button>

            <button onClick={() => alert("Logout Success")}
              className="text-red-400 hover:bg-slate-700 hover:text-red-300 flex items-center w-full px-2 py-2 text-sm font-medium rounded-md mt-8">
              <LogOut className="mr-3 h-4 w-4" /> Exit To Store
            </button>
          </div>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6">
        {/* Dashboard */}
        {activeTab === "dashboard" && (
          <div>
            <h2 className="text-2xl font-bold mb-4">Dashboard Overview</h2>
            <div className="grid grid-cols-3 gap-4">
              <div className="p-4 bg-white shadow rounded-lg">
                <h3 className="text-lg font-medium">Total Properties</h3>
                <p className="text-2xl font-bold">{stats.totalProperties}</p>
              </div>
              <div className="p-4 bg-white shadow rounded-lg">
                <h3 className="text-lg font-medium">Gallery Images</h3>
                <p className="text-2xl font-bold">{stats.totalGallery}</p>
              </div>
              <div className="p-4 bg-white shadow rounded-lg">
                <h3 className="text-lg font-medium">Messages</h3>
                <p className="text-2xl font-bold">{stats.totalMessages}</p>
              </div>
            </div>
          </div>
        )}

        {/* Manage Property */}
        {activeTab === "property" && (
          <div>
            <h2 className="text-2xl font-bold mb-4">Manage Properties</h2>
            <Link to="/admin-propertiesadd">
              <button className="mb-4 px-4 py-2 bg-green-600 text-white rounded-lg flex items-center">
                <Plus className="mr-2 h-4 w-4" /> Add Property
              </button>
            </Link>
            <div className="grid grid-cols-3 gap-4">
              {properties.map((p) => (
                <div key={p.id} className="bg-white shadow rounded-lg overflow-hidden">
                  <img src={p.img} alt={p.name} className="w-full h-32 object-cover" />
                  <div className="p-3">
                    <h3 className="text-lg font-semibold">{p.name}</h3>
                    <p className="text-sm text-gray-500">{p.type}</p>
                    <div className="flex justify-between mt-3">
                      <Link to="/admin-propertiesupdate">
                        <button className="px-3 py-1 bg-blue-500 text-white rounded flex items-center">
                          <Edit className="h-4 w-4 mr-1" /> Edit
                        </button>
                      </Link>
                      <button onClick={() => setProperties(properties.filter(item => item.id !== p.id))}
                        className="px-3 py-1 bg-red-500 text-white rounded flex items-center">
                        <Trash className="h-4 w-4 mr-1" /> Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Manage Gallery */}
        {activeTab === "gallery" && (
          <div>
            <h2 className="text-2xl font-bold mb-4">Manage Gallery</h2>
            <div className="mb-4 flex items-center space-x-2">
              <input type="file" accept="image/*" id="uploadImage" className="hidden"
                onChange={(e) => {
                  const file = e.target.files[0];
                  if (file) {
                    const newImage = { id: gallery.length + 1, url: URL.createObjectURL(file), name: file.name };
                    setGallery([...gallery, newImage]);
                  }
                }} />
              <label htmlFor="uploadImage" className="px-4 py-2 bg-green-600 text-white rounded-lg flex items-center cursor-pointer">
                <Plus className="mr-2 h-4 w-4" /> Upload Image
              </label>
            </div>
            <div className="grid grid-cols-3 gap-4">
              {gallery.map((g) => (
                <div key={g.id} className="bg-white shadow rounded-lg overflow-hidden">
                  <img src={g.url} alt={g.name} className="w-full h-32 object-cover" />
                  <div className="p-2 flex justify-between items-center">
                    <span className="truncate">{g.name}</span>
                    <button onClick={() => setGallery(gallery.filter(item => item.id !== g.id))}
                      className="px-2 py-1 bg-red-500 text-white rounded flex items-center">
                      <Trash className="h-4 w-4 mr-1" /> Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Manage Replies */}
        {activeTab === "reply" && (
          <div>
            <h2 className="text-2xl font-bold mb-4">Manage Replies</h2>
            <table className="w-full bg-white shadow rounded-lg">
              <thead>
                <tr className="bg-gray-100">
                  <th className="px-4 py-2">Email</th>
                  <th className="px-4 py-2">Message</th>
                  <th className="px-4 py-2">Status</th>
                  <th className="px-4 py-2">Actions</th>
                </tr>
              </thead>
              <tbody>
                {replies.map((r) => (
                  <tr key={r.id} className="border-b">
                    <td className="px-4 py-2">{r.email}</td>
                    <td className="px-4 py-2">{r.message}</td>
                    <td className="px-4 py-2">{r.read ? <span className="text-green-600">Read</span> : <span className="text-red-600">Unread</span>}</td>
                    <td className="px-4 py-2 space-x-2">
                      <Link to="/admin-reply">
                        <button className="px-3 py-1 bg-blue-500 text-white rounded">Reply</button>
                      </Link>
                      <button onClick={() => setReplies(replies.filter(item => item.id !== r.id))}
                        className="px-3 py-1 bg-red-500 text-white rounded">Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
