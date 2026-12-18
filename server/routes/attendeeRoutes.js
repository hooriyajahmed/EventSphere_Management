
// const express = require("express");
// const router = express.Router();

// const {
//     getEvents,
//     getEventDetails,
//     getEventSchedule,
//     getExhibitors,
//     getExhibitorDetails,
//     registerForEvent,
//     registerForSession,
//     bookmarkSession,
//     getBookmarks,
//     getNotifications
// } = require("../controllers/attendeeController");

// const { protect, authorizeRoles } = require("../middleware/authMiddleware");

// // All routes require attendee login
// router.use(protect);
// router.use(authorizeRoles("attendee"));

// // Events
// router.get("/events", getEvents);
// router.get("/events/:id", getEventDetails);
// router.get("/events/:id/schedule", getEventSchedule);

// // Exhibitors
// router.get("/exhibitors", getExhibitors);
// router.get("/exhibitors/:id", getExhibitorDetails);

// // Event and session registration
// router.post("/events/:id/register", registerForEvent);
// router.post("/sessions/:id/register", registerForSession);

// // Bookmarks
// router.post("/sessions/:id/bookmark", bookmarkSession);
// router.get("/bookmarks", getBookmarks);

// // Notifications
// router.get("/notifications", getNotifications);

// module.exports = router;
const router = require("express").Router();

module.exports = router;