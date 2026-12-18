const express = require("express");
const router = express.Router();
const { createFeedback, getMyFeedback, getAllFeedback, resolveFeedback } = require("../../controllers/attendee/feedbackController");
const { protect, authorizeRoles } = require("../../middleware/authMiddleware");

router.use(protect);

router.post("/", createFeedback);   // koi bhi logged-in user
router.get("/my", getMyFeedback);   // "/my" ko "/:id" se pehle rakhna zaroori hai

// Sirf admin
router.get("/", authorizeRoles("admin"), getAllFeedback);
router.patch("/:id/resolve", authorizeRoles("admin"), resolveFeedback);

module.exports = router;