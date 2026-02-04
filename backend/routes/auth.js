const router = require("express").Router();
const bcrypt = require("bcryptjs");
const User = require("../models/User");
const { sendOTP } = require("../utils/sendEmail");

/*
========================================
REGISTER  → SEND OTP
POST /api/auth/register
========================================
*/
router.post("/register", async (req, res) => {
  try {
    console.log("REGISTER HIT:", req.body);

    const { name, surname, email, gender, password } = req.body;

    // Validation
    if (!name || !surname || !email || !gender || !password) {
      return res.status(400).json({ message: "All fields required" });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ message: "Invalid email format" });
    }

    if (password.length < 6) {
      return res
        .status(400)
        .json({ message: "Password must be at least 6 characters" });
    }

    // Check if user already exists
    const exist = await User.findOne({ email });
    if (exist) {
      return res.status(400).json({ message: "User already exists" });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Generate OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const otpExpiry = Date.now() + 5 * 60 * 1000; // 5 minutes

    // Create user (not verified yet)
    await User.create({
      name,
      surname,
      email,
      gender,
      password: hashedPassword,
      otp,
      otpExpiry,
      isVerified: false
    });

    // Send email OTP
    await sendOTP(email, otp);

    return res.status(201).json({
      message: "OTP sent to your email",
      email
    });
  } catch (err) {
    console.error("REGISTER ERROR:", err);
    res.status(500).json({ message: "Registration failed" });
  }
});

/*
========================================
VERIFY OTP
POST /api/auth/verify-otp
========================================
*/
router.post("/verify-otp", async (req, res) => {
  try {
    console.log("VERIFY OTP HIT:", req.body);

    const { email, otp } = req.body;

    if (!email || !otp) {
      return res.status(400).json({ message: "Email and OTP required" });
    }

    const user = await User.findOne({ email });

    if (!user) return res.status(400).json({ message: "User not found" });

    if (user.otp !== otp)
      return res.status(400).json({ message: "Invalid OTP" });

    if (user.otpExpiry < Date.now())
      return res.status(400).json({ message: "OTP expired" });

    // Verify user now
    user.isVerified = true;
    user.otp = null;
    user.otpExpiry = null;

    await user.save();

    res.json({ message: "Account verified successfully" });
  } catch (err) {
    console.error("OTP VERIFY ERROR:", err);
    res.status(500).json({ message: "OTP verification failed" });
  }
});

/*
========================================
LOGIN
POST /api/auth/login
========================================
*/
router.post("/login", async (req, res) => {
  try {
    console.log("LOGIN HIT:", req.body);

    const { email, password } = req.body;

    if (!email || !password)
      return res
        .status(400)
        .json({ message: "Email and password required" });

    const user = await User.findOne({ email });

    if (!user)
      return res.status(400).json({ message: "User not found" });

    if (!user.isVerified)
      return res
        .status(400)
        .json({ message: "Please verify your email first" });

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch)
      return res.status(400).json({ message: "Invalid credentials" });

    return res.json({
      message: "Login successful",
      user: {
        id: user._id,
        name: user.name,
        surname: user.surname,
        email: user.email,
        gender: user.gender
      }
    });
  } catch (err) {
    console.error("LOGIN ERROR:", err);
    res.status(500).json({ message: "Login failed" });
  }
});

/*
========================================
RESEND OTP
POST /api/auth/resend-otp
========================================
*/
router.post("/resend-otp", async (req, res) => {
  try {
    console.log("RESEND OTP HIT:", req.body);

    const { email } = req.body;

    if (!email)
      return res.status(400).json({ message: "Email required" });

    const user = await User.findOne({ email });

    if (!user)
      return res.status(400).json({ message: "User not found" });

    if (user.isVerified)
      return res
        .status(400)
        .json({ message: "Account already verified" });

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    user.otp = otp;
    user.otpExpiry = Date.now() + 5 * 60 * 1000;

    await user.save();
    await sendOTP(email, otp);

    res.json({ message: "OTP resent successfully" });
  } catch (err) {
    console.error("RESEND OTP ERROR:", err);
    res.status(500).json({ message: "Failed to resend OTP" });
  }
});

module.exports = router;
