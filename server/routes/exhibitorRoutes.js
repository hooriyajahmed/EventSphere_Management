
// const express = require("express");
// const router = express.Router();

// const {
//     getProfile,
//     updateProfile,
//     applyForEvent,
//     getMyApplications,
//     getAvailableBooths,
//     reserveBooth,
//     getMyBooths,
//     updateBooth,
//     getMessages,
//     sendMessage
// } = require("../controllers/exhibitorController");

// const { protect, authorizeRoles } = require("../middleware/authMiddleware");

// // Only logged-in exhibitors can access these routes
// router.use(protect);
// router.use(authorizeRoles("exhibitor"));

// // Profile
// router.get("/profile", getProfile);
// router.put("/profile", updateProfile);

// // Event applications
// router.post("/events/:id/apply", applyForEvent);
// router.get("/applications", getMyApplications);

// // Booth management
// router.get("/booths/available", getAvailableBooths);
// router.post("/booths/reserve", reserveBooth);
// router.get("/booths/my-booths", getMyBooths);
// router.put("/booths/:id", updateBooth);

// // Communication
// router.get("/messages", getMessages);
// router.post("/messages", sendMessage);

// module.exports = router;
const router = require("express").Router();

module.exports = router;