const mongoose = require("mongoose");
const Registration = require("../../models/Registration");
const Bookmark = require("../../models/Bookmark");
const Notification = require("../../models/Notification");

const isValidId = (id) => mongoose.isValidObjectId(id);

// =============== REGISTRATIONS ===============

// Expo ya session ke liye register
exports.createRegistration = async (req, res) => {
  try {
    const { expo, session } = req.body;

    if (!isValidId(expo)) {
      return res.status(400).json({ message: "Valid expo id is required" });
    }
    if (session && !isValidId(session)) {
      return res.status(400).json({ message: "Invalid session id" });
    }

    const registration = await Registration.create({
      user: req.user._id, // user token se aata hai, body se nahi
      expo,
      session: session || null,
    });

    res.status(201).json({ message: "Registered successfully", registration });
  } catch (error) {
    // 11000 = unique index tooti, yani pehle se registered hai
    if (error.code === 11000) {
      return res.status(400).json({ message: "You are already registered" });
    }
    res.status(500).json({ message: error.message });
  }
};

// Meri saari registrations
exports.getMyRegistrations = async (req, res) => {
  try {
    const registrations = await Registration.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json({ count: registrations.length, registrations });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Registration cancel
exports.cancelRegistration = async (req, res) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({ message: "Invalid id" });
    }

    // user bhi match hota hai, taake koi doosre ki registration cancel na kar sake
    const deleted = await Registration.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!deleted) {
      return res.status(404).json({ message: "Registration not found" });
    }

    res.json({ message: "Registration cancelled" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// =============== BOOKMARKS ===============

exports.addBookmark = async (req, res) => {
  try {
    const { session } = req.body;

    if (!isValidId(session)) {
      return res.status(400).json({ message: "Valid session id is required" });
    }

    const bookmark = await Bookmark.create({ user: req.user._id, session });
    res.status(201).json({ message: "Session bookmarked", bookmark });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ message: "Session already bookmarked" });
    }
    res.status(500).json({ message: error.message });
  }
};

exports.getMyBookmarks = async (req, res) => {
  try {
    const bookmarks = await Bookmark.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json({ count: bookmarks.length, bookmarks });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.removeBookmark = async (req, res) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({ message: "Invalid id" });
    }

    const deleted = await Bookmark.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!deleted) {
      return res.status(404).json({ message: "Bookmark not found" });
    }

    res.json({ message: "Bookmark removed" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// =============== NOTIFICATIONS ===============

exports.getMyNotifications = async (req, res) => {
  try {
    const notifications = await Notification.find({ user: req.user._id }).sort({ createdAt: -1 });
    const unreadCount = notifications.filter((n) => !n.isRead).length;

    res.json({ unreadCount, notifications });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.markNotificationRead = async (req, res) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({ message: "Invalid id" });
    }

    const notification = await Notification.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      { isRead: true },
      { new: true }
    );

    if (!notification) {
      return res.status(404).json({ message: "Notification not found" });
    }

    res.json({ message: "Marked as read", notification });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.markAllNotificationsRead = async (req, res) => {
  try {
    await Notification.updateMany({ user: req.user._id, isRead: false }, { isRead: true });
    res.json({ message: "All notifications marked as read" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};