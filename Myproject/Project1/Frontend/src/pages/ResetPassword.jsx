import React, { useState } from "react";
import axios from "axios";

const ResetPassword = ({ email }) => {
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [message, setMessage] = useState("");

  const handleReset = async (e) => {
    e.preventDefault();

    if (newPassword !== confirm) {
      return setMessage("❌ Passwords do not match");
    }

    try {
      await axios.post("http://localhost:5000/api/auth/reset-password", {
        email, otp, newPassword
      });
      setMessage("✅ Password reset successfully!");
    } catch (err) {
      setMessage("❌ " + (err.response?.data?.msg || "Failed to reset password"));
    }
  };

  return (
    <form onSubmit={handleReset} className="mt-6">
      <h3 className="text-lg font-semibold text-gray-700 mb-2">Reset Your Password</h3>
      <input
        type="text"
        required
        placeholder="Enter OTP"
        className="w-full px-4 py-2 mb-2 border border-gray-300 rounded"
        value={otp}
        onChange={(e) => setOtp(e.target.value)}
      />
      <input
        type="password"
        required
        placeholder="New Password"
        className="w-full px-4 py-2 mb-2 border border-gray-300 rounded"
        value={newPassword}
        onChange={(e) => setNewPassword(e.target.value)}
      />
      <input
        type="password"
        required
        placeholder="Confirm New Password"
        className="w-full px-4 py-2 mb-4 border border-gray-300 rounded"
        value={confirm}
        onChange={(e) => setConfirm(e.target.value)}
      />
      <button type="submit" className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700">
        Reset Password
      </button>
      {message && <p className="text-sm text-center mt-3">{message}</p>}
    </form>
  );
};

export default ResetPassword;
