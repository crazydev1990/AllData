
const mongoose = require("mongoose");

const verificationSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true
    },
    emailOtp: {
      type: String,
      default: ""
    },
    emailOtpExpiry: {
      type: Date
    },
    emailVerified: {
      type: Boolean,
      default: false
    },
    lastEmailSentAt: {
      type: Date
    },
    expiresAt: {
      type: Date,
      default: () => new Date(Date.now() + 30 * 60 * 1000),
      expires: 0
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Verification", verificationSchema);
