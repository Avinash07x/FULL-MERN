const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  firstName: { type: String, required: true },
  lastName: String,
  email: { type: String, required: true, unique: true },
  phone: String,
  password: { type: String, required: true },
  company: String,
  street1: String,
  street2: String,
  city: String,
  state: String,
  postcode: String,
  country: String,
  taxId: String,

  // For Forgot Password - OTP
  resetOTP: String,
  resetOTPExpire: Date
}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);
