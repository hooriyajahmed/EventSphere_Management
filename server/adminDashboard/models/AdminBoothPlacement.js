const mongoose = require("mongoose");

// Keep floor-plan fields separate: the group's Booth schema stays untouched.
const schema = new mongoose.Schema({
  booth: { type: mongoose.Schema.Types.ObjectId, ref: "Booth", required: true, unique: true },
  expo: { type: mongoose.Schema.Types.ObjectId, ref: "Expo", required: true },
  row: { type: Number, required: true, min: 1, max: 20, validate: Number.isInteger },
  column: { type: Number, required: true, min: 1, max: 20, validate: Number.isInteger },
  recordedVisits: { type: Number, default: 0, min: 0, validate: Number.isInteger },
}, { timestamps: true });
schema.index({ expo: 1, row: 1, column: 1 }, { unique: true });
module.exports = mongoose.model("AdminBoothPlacement", schema);
