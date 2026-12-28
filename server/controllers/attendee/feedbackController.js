const mongoose = require("mongoose");
const Feedback = require("../../models/Feedback");

// Feedback ya issue bhejna
exports.createFeedback = async (req, res) => {
  try {
    const { type, subject, message } = req.body;

    if (!["suggestion", "issue"].includes(type)) {
      return res.status(400).json({ message: "Type must be suggestion or issue" });
    }
    if (!subject || !message) {
      return res.status(400).json({ message: "Subject and message are required" });
    }

    const feedback = await Feedback.create({ user: req.user._id, type, subject, message });
    res.status(201).json({ message: "Feedback submitted, thank you", feedback });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Meri bheji hui feedback
exports.getMyFeedback = async (req, res) => {
  try {
    const feedback = await Feedback.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json({ count: feedback.length, feedback });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Admin: sab ki feedback dekhna
exports.getAllFeedback = async (req, res) => {
  try {
    const feedback = await Feedback.find().populate("user", "name email role").sort({ createdAt: -1 });
    res.json({ count: feedback.length, feedback });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Admin: feedback ko resolved mark karna
exports.resolveFeedback = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid id" });
    }

    const feedback = await Feedback.findByIdAndUpdate(
      req.params.id,
      { status: "resolved" },
      { new: true }
    );

    if (!feedback) {
      return res.status(404).json({ message: "Feedback not found" });
    }

    res.json({ message: "Feedback marked as resolved", feedback });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};