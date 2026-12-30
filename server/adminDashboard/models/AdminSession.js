const mongoose = require("mongoose");

// Canonical name is required by the existing Bookmark and Registration models.
const sessionSchema = new mongoose.Schema({
  expo: { type: mongoose.Schema.Types.ObjectId, ref: "Expo", required: true, index: true },
  topic: { type: String, required: true, trim: true, maxlength: 160 },
  speaker: { type: String, required: true, trim: true, maxlength: 160 },
  location: { type: String, required: true, trim: true, maxlength: 200 },
  startTime: { type: Date, required: true },
  endTime: { type: Date, required: true },
}, { timestamps: true });
module.exports = mongoose.model("Session", sessionSchema);
