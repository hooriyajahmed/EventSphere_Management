const express = require("express");
const router = express.Router();
const { protect, authorize } = require("../../middleware/authMiddleware");

// ---------- Exhibitor controllers ----------
const {
    registerExhibitor,createExhibitor, getAllExhibitors, getSingleExhibitor,
    updateExhibitor, deleteExhibitor,
    getMyExhibitor, updateMyExhibitor
} = require("../../controllers/exibitor/exhibitorController");

// ---------- Booth controllers ----------
const {
    createBooth, getAllBooths, getSingleBooth,
    updateBooth, deleteBooth
} = require("../../controllers/exibitor/boothController");

// ---------- Booking controllers ----------
const {
    createBooking, getAllBookings, getSingleBooking,
    updateBooking, deleteBooking, approveBooking, rejectBooking,
    getMyBookings
} = require("../../controllers/exibitor/bookingController");

// ---------- Message controllers ----------
const {
    createMessage, getAllMessages, getSingleMessage,
    updateMessage, deleteMessage
} = require("../../controllers/exibitor/messageController");

// ==================================================
// 1. EXHIBITOR SELF (token se)
// ==================================================
router.post("/register", registerExhibitor);
router.get("/me", protect, authorize("exhibitor"), getMyExhibitor);
router.put("/me", protect, authorize("exhibitor"), updateMyExhibitor);

// ==================================================
// 2. BOOTHS
// ==================================================
// Admin — booth create/update/delete
router.post("/booths", protect, authorize("admin"), createBooth);
router.put("/booths/:id", protect, authorize("admin"), updateBooth);
router.delete("/booths/:id", protect, authorize("admin"), deleteBooth);

// Admin + Exhibitor — booth dekhna
router.get("/booths", protect, authorize("admin", "exhibitor"), getAllBooths);
router.get("/booths/:id", protect, authorize("admin", "exhibitor"), getSingleBooth);

// ==================================================
// 3. BOOKINGS
// ==================================================
// Exhibitor — apni booking banao, apni bookings dekho
router.post("/bookings", protect, authorize("exhibitor"), createBooking);
router.get("/bookings/my", protect, authorize("exhibitor"), getMyBookings);
router.get("/bookings/:id", protect, authorize("admin", "exhibitor"), getSingleBooking);

// Admin — sab bookings, approve/reject/update/delete
router.get("/bookings", protect, authorize("admin"), getAllBookings);
router.put("/bookings/:id/approve", protect, authorize("admin"), approveBooking);
router.put("/bookings/:id/reject", protect, authorize("admin"), rejectBooking);
router.put("/bookings/:id", protect, authorize("admin"), updateBooking);
router.delete("/bookings/:id", protect, authorize("admin"), deleteBooking);

// ==================================================
// 4. MESSAGES
// ==================================================
// Exhibitor + Admin — message banao
router.post("/messages", protect, authorize("exhibitor", "admin"), createMessage);

// Exhibitor — apne messages dekho (PEHLE — /messages/:id se pehle)
router.get("/messages/my", protect, authorize("exhibitor"), async (req, res) => {
  try {
    const Exhibitor = require("../../models/Exhibitor");
    const Message = require("../../models/Message");

    const exhibitor = await Exhibitor.findOne({ user: req.user._id });
    if (!exhibitor) return res.status(404).json({ message: "Exhibitor profile not found" });

    const messages = await Message.find({ exhibitor: exhibitor._id }).sort({ createdAt: -1 });
    res.json({ count: messages.length, messages });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Admin — sab messages dekho
router.get("/messages", protect, authorize("admin"), getAllMessages);

// Admin + Exhibitor — single message dekho
router.get("/messages/:id", protect, authorize("admin", "exhibitor"), getSingleMessage);

// Admin — update/delete
router.put("/messages/:id", protect, authorize("admin"), updateMessage);
router.delete("/messages/:id", protect, authorize("admin"), deleteMessage);

// ==================================================
// 5. EXHIBITOR CRUD (admin)
// ==================================================
router.post("/", protect, authorize("admin"), createExhibitor);
router.get("/", protect, authorize("admin"), getAllExhibitors);
router.put("/:id", protect, authorize("admin"), updateExhibitor);
router.delete("/:id", protect, authorize("admin"), deleteExhibitor);

// Single — admin ya exhibitor (controller mein ownership check)
router.get("/:id", protect, authorize("admin", "exhibitor"), getSingleExhibitor);

module.exports = router;