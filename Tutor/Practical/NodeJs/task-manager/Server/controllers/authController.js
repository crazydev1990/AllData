
const crypto = require("crypto");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const User = require("../models/authSchema");
const Verification = require("../models/verificationSchema");
const sendEmailOTP = require("../utils/email");

// OTP generate
const generateOTP = () => {
  return crypto.randomInt(100000, 1000000).toString();
};

// OTP hash
const hashOTP = (otp) => {
  return crypto.createHash("sha256").update(otp).digest("hex");
};

// JWT generate
const generateToken = (userId) => {
  return jwt.sign(
    { id: userId },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRE || "1d" }
  );
};

// EMAIL OTP SEND
exports.sendEmailOTP = async (req, res) => {
  try {
    const email = String(req.body.email || "").trim().toLowerCase();

    if (!email) {
      return res.status(400).json({
        message: "Email is required"
      });
    }

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(409).json({
        message: "Email already registered"
      });
    }

    let verification = await Verification.findOne({ email });

    if (
      verification?.lastEmailSentAt &&
      Date.now() - verification.lastEmailSentAt.getTime() < 60000
    ) {
      return res.status(429).json({
        message: "Please wait before requesting another OTP"
      });
    }

    const otp = generateOTP();

    await sendEmailOTP(email, otp);

    const otpExpiry = new Date(Date.now() + 5 * 60 * 1000);

    verification = await Verification.findOneAndUpdate(
      { email },
      {
        $set: {
          emailOtp: hashOTP(otp),
          emailOtpExpiry: otpExpiry,
          emailVerified: false,
          lastEmailSentAt: new Date(),
          expiresAt: new Date(Date.now() + 30 * 60 * 1000)
        }
      },
      { new: true, upsert: true }
    );

    res.status(200).json({
      message: "Email OTP sent successfully"
    });

  } catch (error) {
    res.status(500).json({
      message: "Unable to send Email OTP"
    });
  }
};

// EMAIL OTP VERIFY
exports.verifyEmailOTP = async (req, res) => {
  try {
    const email = String(req.body.email || "").trim().toLowerCase();
    const otp = String(req.body.otp || "").trim();

    if (!email || !/^\d{6}$/.test(otp)) {
      return res.status(400).json({
        message: "Valid email and 6 digit OTP are required"
      });
    }

    const verification = await Verification.findOne({ email });

    if (
      !verification ||
      !verification.emailOtp ||
      !verification.emailOtpExpiry ||
      verification.emailOtpExpiry < new Date()
    ) {
      return res.status(400).json({
        message: "OTP is invalid or expired"
      });
    }

    if (verification.emailOtp !== hashOTP(otp)) {
      return res.status(400).json({
        message: "Incorrect OTP"
      });
    }

    verification.emailVerified = true;
    verification.emailOtp = "";
    verification.emailOtpExpiry = null;

    await verification.save();

    res.status(200).json({
      message: "Email verified successfully"
    });

  } catch (error) {
    res.status(500).json({
      message: "Email verification failed"
    });
  }
};

// REGISTER
exports.register = async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      phoneNumber,
      address,
      date
    } = req.body;

    const cleanEmail = String(email || "").trim().toLowerCase();
    const cleanPhone = String(phoneNumber || "").trim();

    if (
      !name ||
      !cleanEmail ||
      !password ||
      !cleanPhone ||
      !address ||
      !date
    ) {
      return res.status(400).json({
        message: "All fields are required"
      });
    }

    if (String(password).length < 6) {
      return res.status(400).json({
        message: "Password must contain at least 6 characters"
      });
    }

    const verification = await Verification.findOne({
      email: cleanEmail,
      emailVerified: true
    });

    if (!verification) {
      return res.status(403).json({
        message: "Please verify your email before registration"
      });
    }

    const existingUser = await User.findOne({
      $or: [
        { email: cleanEmail },
        { phoneNumber: cleanPhone }
      ]
    });

    if (existingUser) {
      return res.status(409).json({
        message: "Email or phone number already registered"
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email: cleanEmail,
      password: hashedPassword,
      phoneNumber: cleanPhone,
      address,
      date,
      emailVerified: true
    });

    await Verification.deleteOne({ _id: verification._id });

    res.status(201).json({
      message: "Registration successful",
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    });

  } catch (error) {
    res.status(500).json({
      message: "Registration failed"
    });
  }
};

// LOGIN
exports.login = async (req, res) => {
  try {
    const email = String(req.body.email || "").trim().toLowerCase();
    const { password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required"
      });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(401).json({
        message: "Invalid email or password"
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid email or password"
      });
    }

    if (!user.emailVerified) {
      return res.status(403).json({
        message: "Please verify your email"
      });
    }

    const token = generateToken(user._id);

    res.status(200).json({
      message: "Login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    });

  } catch (error) {
    res.status(500).json({
      message: "Login failed"
    });
  }
};
