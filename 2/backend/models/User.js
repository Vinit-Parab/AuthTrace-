import mongoose from "mongoose";

const otpSchema = new mongoose.Schema({
  code: { type: String },
  expires: { type: Date }
});

const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  otp: otpSchema,
  isVerified: { type: Boolean, default: false },
  lastLogin: { type: Date }
});

// 🔹 Helper method to clear expired OTP
userSchema.methods.clearExpiredOTP = function () {
  if (this.otp && this.otp.expires && this.otp.expires < new Date()) {
    this.otp.code = null;
    this.otp.expires = null;
  }
};

const User = mongoose.model("User", userSchema);
export default User;
