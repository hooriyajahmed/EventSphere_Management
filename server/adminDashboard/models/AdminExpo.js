const mongoose = require("mongoose");

// The canonical model name matches the existing Registration.expo reference.
const expoSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 160 },
  date: { type: String, required: true, match: /^\d{4}-\d{2}-\d{2}$/ },
  location: { type: String, required: true, trim: true, maxlength: 200 },
  theme: { type: String, trim: true, maxlength: 120, default: "" },
  description: { type: String, trim: true, maxlength: 4000, default: "" },
}, { timestamps: true });

module.exports = mongoose.model("Expo", expoSchema);
