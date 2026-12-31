const crypto = require("crypto");
const User = require("../models/User");
const Exhibitor = require("../models/Exhibitor");
const generateToken = require("../utils/generateToken");
const sendEmail = require("../utils/sendEmail");

const normalizeEmail = (email) => String(email || "").trim().toLowerCase();

const isStrongPassword = (password) =>
  typeof password === "string" && /^(?=.*[A-Za-z])(?=.*\d).{8,}$/.test(password);

const PASSWORD_MESSAGE = "Password must be at least 8 characters and include a letter and a number";

const getAdminEmails = () =>
  (process.env.ADMIN_EMAILS || "")
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);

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

    let userRole;
    if (getAdminEmails().includes(email)) {
      userRole = "admin";
    } else {
      userRole = ["attendee", "exhibitor"].includes(role) ? role : "attendee";
    }

    if (userRole === "exhibitor") {
      const { companyName, phone } = req.body;
      if (!companyName || !phone) {
        return res.status(400).json({
          message: "companyName and phone are required for exhibitor registration",
        });
      }
    }

    const user = await User.create({ name, email, password, role: userRole });

let exhibitor = null;

if (userRole === "exhibitor") {
  const { companyName, phone, description, products, logo } = req.body;

  exhibitor = await Exhibitor.findOneAndUpdate(
    { email },
    {
      $set: {
        user: user._id,
        companyName,
        email,
        phone,
        description,
        products,
        logo,
      },
    },
    {
      new: true,
      upsert: true,
      runValidators: true,
      setDefaultsOnInsert: true,
    }
  );
}

    res.status(201).json({
      message: "Registration successful",
      token: generateToken(user._id, user.role),
      user: { id: user._id, name: user.name, email: user.email, role: user.role },
      ...(exhibitor && {
        exhibitor: {
          id: exhibitor._id,
          companyName: exhibitor.companyName,
          status: exhibitor.status,
        },
      }),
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

   let exhibitor = null;

if (user.role === "exhibitor") {
  exhibitor = await Exhibitor.findOneAndUpdate(
    { email: user.email },
    { $set: { user: user._id } },
    { new: true }
  ).select("companyName status");
}
    res.json({
      message: "Login successful",
      token: generateToken(user._id, user.role),
      user: { id: user._id, name: user.name, email: user.email, role: user.role },
      ...(exhibitor && {
        exhibitor: {
          id: exhibitor._id,
          companyName: exhibitor.companyName,
          status: exhibitor.status,
        },
      }),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ---------- FORGOT PASSWORD ----------
exports.forgotPassword = async (req, res) => {
  try {
    const email = normalizeEmail(req.body.email);

    const user = await User.findOne({ email }).select("+resetOTPExpire");
    if (!user) {
      return res.status(404).json({ message: "No user found with this email" });
    }

    if (user.resetOTPExpire && user.resetOTPExpire.getTime() - Date.now() > 9 * 60 * 1000) {
      return res.status(429).json({ message: "Please wait a minute before requesting another OTP" });
    }

    const otp = crypto.randomInt(100000, 1000000).toString();

    user.resetOTP = crypto.createHash("sha256").update(otp).digest("hex");
    user.resetOTPExpire = Date.now() + 10 * 60 * 1000;
    await user.save();

    await sendEmail(
  user.email,
  "EventSphere Password Reset OTP",
  `EventSphere Verification Code

Your verification code is: ${otp}

This code was requested for password reset on EventSphere.
If you did not request this, please ignore this email.

EventSphere Team`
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
  try {
    const { _id, name, email, role, createdAt } = req.user;

    const payload = {
      user: { id: _id, name, email, role, createdAt }
    };

    if (role === "exhibitor") {
      const exhibitor = await Exhibitor.findOneAndUpdate(
        { email },
        { $set: { user: _id } },
        { new: true }
      ).select("companyName phone description products logo status");

      if (exhibitor) {
        payload.exhibitor = {
          id: exhibitor._id,
          companyName: exhibitor.companyName,
          phone: exhibitor.phone,
          description: exhibitor.description,
          products: exhibitor.products,
          logo: exhibitor.logo,
          status: exhibitor.status,
        };
      }
    }

    res.json(payload);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};