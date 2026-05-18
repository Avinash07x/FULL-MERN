import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Register = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    firstName: "", lastName: "", email: "", phone: "",
    password: "", confirmPassword: "", company: "", street1: "", street2: "",
    city: "", state: "", postcode: "", country: "", taxId: ""
  });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("/api/auth/register", form);
      if (res.status === 201 || res.data.success) {
        alert("✅ Registered successfully!");
        navigate("/");
      }
    } catch (err) {
      console.error("❌ Registration failed:", err.response?.data || err.message);
      alert("❌ Registration failed. Please try again.");
    }
  };

  const inputStyle = "w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500";

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <form onSubmit={handleSubmit} className="w-full max-w-2xl p-6 bg-white shadow-lg rounded-lg">
        <h2 className="text-3xl font-bold text-center mb-6 text-gray-800">Create an Account</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input className={inputStyle} name="firstName" placeholder="First Name" onChange={handleChange} />
          <input className={inputStyle} name="lastName" placeholder="Last Name" onChange={handleChange} />
          <input className={inputStyle + " md:col-span-2"} name="email" placeholder="Email Address" onChange={handleChange} />
          <input className={inputStyle + " md:col-span-2"} name="phone" placeholder="Phone Number" onChange={handleChange} />
        </div>

        <h3 className="mt-6 mb-2 text-lg font-semibold text-gray-700">Billing Address</h3>
        <input className={inputStyle + " mb-2"} name="company" placeholder="Company Name (Optional)" onChange={handleChange} />
        <input className={inputStyle + " mb-2"} name="street1" placeholder="Street Address" onChange={handleChange} />
        <input className={inputStyle + " mb-2"} name="street2" placeholder="Street Address 2" onChange={handleChange} />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-2">
          <input className={inputStyle} name="city" placeholder="City" onChange={handleChange} />
          <input className={inputStyle} name="state" placeholder="State" onChange={handleChange} />
          <input className={inputStyle} name="postcode" placeholder="Postcode" onChange={handleChange} />
        </div>
        <input className={inputStyle + " mb-2"} name="country" placeholder="Country" onChange={handleChange} />
        <input className={inputStyle + " mb-4"} name="taxId" placeholder="Tax ID (Optional)" onChange={handleChange} />

        <h3 className="mt-4 mb-2 text-lg font-semibold text-gray-700">Account Security</h3>
        <input className={inputStyle + " mb-2"} type="password" name="password" placeholder="Password" onChange={handleChange} />
        <input className={inputStyle + " mb-4"} type="password" name="confirmPassword" placeholder="Confirm Password" onChange={handleChange} />

        <div className="flex items-center mb-4">
          <input type="checkbox" required className="mr-2" />
          <label className="text-sm text-gray-600">I agree to the <a href="#" className="text-blue-500 underline">Terms of Service</a></label>
        </div>

        <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition duration-200">Register</button>

        <p className="text-center text-sm mt-4">
          Already have an account? <a href="/" className="text-blue-600 underline">Login</a>
        </p>
      </form>
    </div>
  );
};

export default Register;


