const mongoose = require("mongoose");

const registrationSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    expo: { type: mongoose.Schema.Types.ObjectId, ref: "Expo", required: true },
    // session khali ho to expo ki registration hai, warna us session/workshop ki
    session: { type: mongoose.Schema.Types.ObjectId, ref: "Session", default: null },
  },
  { timestamps: true }
);

// Ek user ek hi expo/session me do baar register na ho sake
registrationSchema.index({ user: 1, expo: 1, session: 1 }, { unique: true });

module.exports = mongoose.model("Registration", registrationSchema);