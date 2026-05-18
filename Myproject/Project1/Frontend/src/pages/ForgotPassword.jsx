import React, { useState } from "react";
import axios from "axios";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [message, setMessage] = useState("");

  const handleSendOTP = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/auth/forgot-password", { email });
      setOtpSent(true);
      setMessage("✅ OTP sent to your email.");
    } catch (err) {
      setMessage("❌ " + (err.response?.data?.msg || "Failed to send OTP"));
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <form onSubmit={handleSendOTP} className="w-full max-w-md p-6 bg-white rounded shadow">
        <h2 className="text-2xl font-bold text-center mb-4">Forgot Password</h2>
        <input
          type="email"
          required
          className="w-full px-4 py-2 mb-4 border border-gray-300 rounded"
          placeholder="Enter your registered email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
          Send OTP
        </button>
        {message && <p className="text-sm text-center mt-4">{message}</p>}
        {otpSent && <ResetPassword email={email} />}
      </form>
    </div>
  );
};

export default ForgotPassword;
