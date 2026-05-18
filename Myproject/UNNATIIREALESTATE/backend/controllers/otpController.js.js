import nodemailer from "nodemailer";
import Otp from "../models/Otp.js";

// Send OTP
export const sendOtp = async (req, res) => {
  try {
    const { email } = req.body;
    const otp = Math.floor(100000 + Math.random() * 900000); // 6-digit OTP

    // Save OTP in DB
    await Otp.create({ email, otp });

    // Nodemailer transporter
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: "itsavinash0@gmail.com", // sender email
        pass: process.env.GMAIL_APP_PASSWORD, // 🔑 keep in .env
      },
    });

    await transporter.sendMail({
      from: "itsavinash0@gmail.com",
      to: email,
      subject: "Your OTP Code",
      text: `Your OTP is ${otp}`,
    });

    res.status(200).json({ success: true, message: "OTP sent successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to send OTP", error: error.message });
  }
};
