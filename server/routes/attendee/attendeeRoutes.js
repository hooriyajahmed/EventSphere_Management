const express = require("express");
const router = express.Router();
const {
  createRegistration, getMyRegistrations, cancelRegistration,
  addBookmark, getMyBookmarks, removeBookmark,
  getMyNotifications, markNotificationRead, markAllNotificationsRead,
} = require("../../controllers/attendee/attendeeController");
const { protect, authorizeRoles } = require("../../middleware/authMiddleware");

router.use(protect); // yahan sab ke liye login zaroori hai

// Registrations (sirf attendee)
router.post("/registrations", authorizeRoles("attendee"), createRegistration);
router.get("/registrations", authorizeRoles("attendee"), getMyRegistrations);
router.delete("/registrations/:id", authorizeRoles("attendee"), cancelRegistration);

// Bookmarks (sirf attendee)
router.post("/bookmarks", authorizeRoles("attendee"), addBookmark);
router.get("/bookmarks", authorizeRoles("attendee"), getMyBookmarks);
router.delete("/bookmarks/:id", authorizeRoles("attendee"), removeBookmark);

// Notifications (har logged-in user)
router.get("/notifications", getMyNotifications);
router.patch("/notifications/read-all", markAllNotificationsRead); // :id wale se PEHLE
router.patch("/notifications/:id/read", markNotificationRead);

module.exports = router;