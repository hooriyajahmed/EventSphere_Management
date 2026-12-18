
// const express = require("express");
// const router = express.Router();

// const {
//     createEvent,
//     getEvents,
//     getEventDetails,
//     updateEvent,
//     deleteEvent,
//     getExhibitorApplications,
//     reviewExhibitorApplication,
//     allocateBooth,
//     getBooths,
//     createSession,
//     updateSession,
//     deleteSession,
//     getAnalytics
// } = require("../controllers/adminController");

// const { protect, authorizeRoles } = require("../middleware/authMiddleware");

// // Only admin can access these routes
// router.use(protect);
// router.use(authorizeRoles("admin"));

// // Event management
// router.post("/events", createEvent);
// router.get("/events", getEvents);
// router.get("/events/:id", getEventDetails);
// router.put("/events/:id", updateEvent);
// router.delete("/events/:id", deleteEvent);

// // Exhibitor applications
// router.get("/applications", getExhibitorApplications);
// router.put("/applications/:id/review", reviewExhibitorApplication);

// // Booth management
// router.post("/booths/allocate", allocateBooth);
// router.get("/booths", getBooths);

// // Schedule and sessions
// router.post("/sessions", createSession);
// router.put("/sessions/:id", updateSession);
// router.delete("/sessions/:id", deleteSession);

// // Analytics
// router.get("/analytics", getAnalytics);

// module.exports = router;
const router = require("express").Router();

module.exports = router;