const crypto = require("crypto");
const User = require("../models/User");
const generateToken = require("../utils/generateToken");
const sendEmail = require("../utils/sendEmail");

// Email ko hamesha ek format me (chhota, bagair space ke)
const normalizeEmail = (email) => String(email || "").trim().toLowerCase();

// Strong password: kam az kam 8 characters, 1 letter aur 1 number
const isStrongPassword = (password) =>
  typeof password === "string" && /^(?=.*[A-Za-z])(?=.*\d).{8,}$/.test(password);

const PASSWORD_MESSAGE = "Password must be at least 8 characters and include a letter and a number";

// .env wali admin emails ki list (chhoti, bagair space ke)
const getAdminEmails = () =>
  (process.env.ADMIN_EMAILS || "")
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
    // console.log("Admin emails:", getAdminEmails()); test krne ke liye

// ---------- REGISTER ----------
exports.register = async (req, res) => {
  try {
    const { name, password, role } = req.body;
    const email = normalizeEmail(req.body.email);

    if (!name || !email || !password) {
      return res.status(400).json({ message: "Name, email and password are required" });
    }

    if (!isStrongPassword(password)) {
      return res.status(400).json({ message: PASSWORD_MESSAGE });
    }

    const exists = await User.findOne({ email });
    if (exists) {
      return res.status(400).json({ message: "Email already registered" });
    }

    // Role tay karna:
    // 1) email admin list me hai to admin
    // 2) warna sirf attendee ya exhibitor (admin bheja bhi to ignore)
    let userRole;
    if (getAdminEmails().includes(email)) {
      userRole = "admin";
    } else {
      userRole = ["attendee", "exhibitor"].includes(role) ? role : "attendee";
    }

    const user = await User.create({ name, email, password, role: userRole });

    res.status(201).json({
      message: "Registration successful",
      token: generateToken(user._id, user.role),
      user: { id: user._id, name: user.name, email: user.email, role: user.role },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
// ---------- LOGIN ----------
exports.login = async (req, res) => {
  try {
    const { password } = req.body;
    const email = normalizeEmail(req.body.email);

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    const user = await User.findOne({ email }).select("+password");

    if (!user || !(await user.matchPassword(password))) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    res.json({
      message: "Login successful",
      token: generateToken(user._id, user.role),
      user: { id: user._id, name: user.name, email: user.email, role: user.role },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ---------- FORGOT PASSWORD ----------
exports.forgotPassword = async (req, res) => {
  try {
    const email = normalizeEmail(req.body.email);

    // resetOTPExpire select:false hai, cooldown check ke liye manga rahe hain
    const user = await User.findOne({ email }).select("+resetOTPExpire");
    if (!user) {
      return res.status(404).json({ message: "No user found with this email" });
    }

    // Cooldown: OTP 10 minute ka hai, agar 9 minute se zyada bacha hai
    // to matlab 1 minute se kam pehle bheja tha
    if (user.resetOTPExpire && user.resetOTPExpire.getTime() - Date.now() > 9 * 60 * 1000) {
      return res.status(429).json({ message: "Please wait a minute before requesting another OTP" });
    }

    // crypto.randomInt Math.random se zyada secure hai
    const otp = crypto.randomInt(100000, 1000000).toString();

    // Naya OTP save hone se purana khud invalid ho jata hai
    user.resetOTP = crypto.createHash("sha256").update(otp).digest("hex");
    user.resetOTPExpire = Date.now() + 10 * 60 * 1000;
    await user.save();

    await sendEmail(
      user.email,
      "EventSphere Password Reset OTP",
      `Your OTP is ${otp}. It will expire in 10 minutes.`
    );

    res.json({ message: "OTP sent to your email" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ---------- RESET PASSWORD ----------
exports.resetPassword = async (req, res) => {
  try {
    const { otp, newPassword } = req.body;
    const email = normalizeEmail(req.body.email);

    if (!email || !otp || !newPassword) {
      return res.status(400).json({ message: "Email, OTP and new password are required" });
    }

    if (!isStrongPassword(newPassword)) {
      return res.status(400).json({ message: PASSWORD_MESSAGE });
    }

    const hashedOTP = crypto.createHash("sha256").update(String(otp)).digest("hex");

    const user = await User.findOne({
      email,
      resetOTP: hashedOTP,
      resetOTPExpire: { $gt: Date.now() },
    }).select("+resetOTP +resetOTPExpire");

    if (!user) {
      return res.status(400).json({ message: "Invalid or expired OTP" });
    }

    user.password = newPassword;
    user.resetOTP = undefined;
    user.resetOTPExpire = undefined;
    await user.save();

    res.json({ message: "Password reset successful, please login" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ---------- MY PROFILE ----------
exports.getMe = async (req, res) => {
  const { _id, name, email, role, createdAt } = req.user;

  res.json({ user: { id: _id, name, email, role, createdAt } });
};