const express = require("express");
const rateLimit = require("express-rate-limit");
const router = express.Router();
const { register, login, forgotPassword, resetPassword, getMe } = require("../controllers/authController");
const { protect } = require("../middleware/authMiddleware");

// 15 minute me ek IP se max 20 requests (testing me 100 kar lo)
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  message: { message: "Too many attempts, please try again later" },
});

router.use(authLimiter); // routes se PEHLE

router.post("/register", register);
router.post("/login", login);
router.post("/forgot-password", forgotPassword);
router.post("/reset-password", resetPassword);
router.get("/me", protect, getMe);

module.exports = router;