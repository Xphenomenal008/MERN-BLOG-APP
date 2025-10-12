const bcrypt = require('bcrypt');
const express = require('express');
const router = express.Router();
const User = require("../models/Usermodel");
const Emailcode = require("../models/Emailcode");
const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

const generateCode = () => {
  return Math.floor(100000 + Math.random() * 900000).toString(); // 6-digit OTP
};

router.post("/", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // --- Validation ---
    if (!name || name.trim() === "") {
      return res.status(400).json({ error: "Name is required" });
    }
    if (name.length < 3 || name.length > 20) {
      return res.status(400).json({ error: "Name length invalid" });
    }

    if (!email || email.trim() === "") {
      return res.status(400).json({ error: "Email is required" });
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ error: "Invalid email format" });
    }

    if (!password || password.trim() === "") {
      return res.status(400).json({ error: "Password is required" });
    }

    // --- Check for existing user ---
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      if (existingUser.isEmailVerified) {
        return res.status(400).json({
          success: false,
          message: "User already registered",
          user: existingUser
        });
      } else {
        const code = generateCode();
        await Emailcode.findOneAndUpdate(
          { email },
          { code },
          { new: true, upsert: true }
        );
        await transporter.sendMail({
          from: process.env.EMAIL_USER,
          to: email,
          subject: 'Verify your email',
          text: `Your verification code is ${code}`
        });
        return res.status(200).json({
          success: true,
          message: "Email not verified. OTP re-sent.",
          user: existingUser
        });
      }
    }

    // --- Create new user ---
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = new User({
      name,
      email,
      password: hashedPassword,
      isEmailVerified: false
    });
    await user.save();

    const code = generateCode();
    await Emailcode.create({ email, code });

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: 'Verify your email',
      text: `Welcome! Your verification code is ${code}`
    });

    return res.status(201).json({
      success: true,
      message: "Registration successful! Please verify your email.",
      user
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server error", details: error.message });
  }
});

router.post("/verify", async (req, res) => {
  const { email, code } = req.body;

  try {
    // Find OTP for email
    const found = await Emailcode.findOne({ email });
    if (!found) {
      return res.status(404).json({
        error: "This email is either already verified or doesn't exist!"
      });
    }

    // Check code
    if (found.code !== code) {
      return res.status(401).json({ message: "Code does not match!" });
    }

    // Mark user as verified
    await User.findOneAndUpdate({ email }, { isEmailVerified: true });

    // Delete the OTP
    await Emailcode.findOneAndDelete({ email });

    return res.status(200).json({ message: "Email verified successfully!" });

  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Server error", details: error.message });
  }
});

module.exports = router;

