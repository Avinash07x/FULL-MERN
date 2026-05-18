import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Login = () => {
    const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    const res = await axios.post("/api/auth/login", form);
    alert("Login successful. Token: " + res.data.token);
    navigate("/Homepage");
  } catch (err) {
    alert(err.response?.data?.msg || "Login failed");
  }
};
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form onSubmit={handleSubmit} className="w-full max-w-sm p-6 bg-white shadow-md rounded">
        <h2 className="text-2xl font-bold mb-6 text-center">Login</h2>
        <input className="input" name="email" placeholder="Email Address" onChange={handleChange} />
        <input className="input" type="password" name="password" placeholder="Password" onChange={handleChange} />

        <div className="flex items-center justify-between mb-3">
          <label className="text-sm">
            <input type="checkbox" className="mr-1" /> Remember Me
          </label>
          <a href="/Forgotpassword" className="text-blue-600 text-sm">Forgot Password?</a>
        </div>

        <button type="submit" className="btn">Login</button>
        <p className="mt-4 text-center text-sm">
          Don’t have an account? <a href="/Register" className="text-blue-600 underline">Register</a>
        </p>
      </form>
    </div>
  );
};

export default Login;
