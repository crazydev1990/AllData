const express = require("express");
const router = express.Router();

const {
  sendEmailOTP,
  verifyEmailOTP,
  register,
  login
} = require("../controllers/authController");

// Email OTP
router.post("/send-email-otp", sendEmailOTP);
router.post("/verify-email-otp", verifyEmailOTP);

// Register and Login
router.post("/register", register);
router.post("/login", login);

module.exports = router;