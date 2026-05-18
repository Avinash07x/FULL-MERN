import React, { useState } from "react";
import { Mail, Reply, Send } from "lucide-react";

export default function AdminContactReply({ contact }) {
  // Example contact details (if not passed as props)
  const defaultContact = {
    id: 1,
    name: "Rahul Sharma",
    email: "rahul@example.com",
    subject: "Property Inquiry",
    message: "I want details about Govindam Project. Please share brochure.",
    date: "2025-09-15",
  };

  const contactData = contact || defaultContact;

  const [reply, setReply] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Reply Sent:", { to: contactData.email, reply });
    alert(`Reply sent to ${contactData.email} ✅`);
    setReply("");
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-6 mt-16">
      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-2xl p-8">
        {/* Contact Info */}
        <h2 className="text-3xl font-bold text-gray-800 mb-6 flex items-center">
          <Mail className="w-6 h-6 mr-2 text-blue-600" /> Contact Reply
        </h2>

        <div className="bg-gray-100 p-6 rounded-xl mb-8">
          <h3 className="text-lg font-semibold text-gray-800 mb-2">
            Contact Details
          </h3>
          <p><span className="font-medium">Name:</span> {contactData.name}</p>
          <p><span className="font-medium">Email:</span> {contactData.email}</p>
          <p><span className="font-medium">Subject:</span> {contactData.subject}</p>
          <p><span className="font-medium">Message:</span> {contactData.message}</p>
          <p className="text-sm text-gray-500 mt-2">
            Received on {contactData.date}
          </p>
        </div>

        {/* Reply Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Your Reply
            </label>
            <textarea
              value={reply}
              onChange={(e) => setReply(e.target.value)}
              placeholder="Type your reply here..."
              rows="6"
              className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <button
            type="submit"
            className="flex items-center justify-center bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-3 rounded-xl transition"
          >
            <Send className="w-5 h-5 mr-2" /> Send Reply
          </button>
        </form>
      </div>
    </div>
  );
}
