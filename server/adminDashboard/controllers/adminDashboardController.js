const mongoose = require("mongoose");
const Expo = require("../models/AdminExpo");
const Session = require("../models/AdminSession");
const Placement = require("../models/AdminBoothPlacement");
const User = require("../../models/User");
const Exhibitor = require("../../models/Exhibitor");
const Booth = require("../../models/Booth");
const Booking = require("../../models/Booking");
const Registration = require("../../models/Registration");
const Bookmark = require("../../models/Bookmark");
const Notification = require("../../models/Notification");

function fail(status, message) {
  const error = new Error(message);
  error.status = status;
  throw error;
}
function validId(id) {
  if (typeof id !== "string" || !mongoose.isObjectIdOrHexString(id)) fail(400, "Invalid ID");
  return id;
}
async function find(model, id, label) {
  const doc = await model.findById(validId(id));
  if (!doc) fail(404, label + " not found");
  return doc;
}
function string(value, label, max, required = true) {
  if (value === undefined && !required) return "";
  if (typeof value !== "string" || (required && !value.trim()) || value.trim().length > max) {
    fail(400, label + " must " + (required ? "contain 1–" : "contain at most ") + max + " characters");
  }
  return value.trim();
}
function integer(value, label, min, max) {
  if (typeof value !== "number" || !Number.isSafeInteger(value) || value < min || value > max)
    fail(400, label + " must be an integer between " + min + " and " + max);
  return value;
}
function expoFields(body) {
  const date = string(body.date, "Date", 10);
  const parsed = new Date(date + "T00:00:00Z");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !Number.isFinite(+parsed) || parsed.toISOString().slice(0, 10) !== date)
    fail(400, "Enter a valid event date");
  return {
    title: string(body.title, "Title", 160), date,
    location: string(body.location, "Location", 200),
    theme: string(body.theme, "Theme", 120, false),
    description: string(body.description, "Description", 4000, false),
  };
}
async function sessionFields(body) {
  await find(Expo, body.expo, "Expo");
  const startTime = new Date(body.startTime);
  const endTime = new Date(body.endTime);
  if (typeof body.startTime !== "string" || typeof body.endTime !== "string" ||
      !Number.isFinite(+startTime) || !Number.isFinite(+endTime) || endTime <= startTime)
    fail(400, "Session end must be after a valid start time");
  return {
    expo: body.expo, topic: string(body.topic, "Topic", 160),
    speaker: string(body.speaker, "Speaker", 160), location: string(body.location, "Location", 200),
    startTime, endTime,
  };
}
async function ensureSessionSlot(fields, exclude) {
  const query = { expo: fields.expo, location: { $regex: "^" + fields.location.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "$", $options: "i" },
    startTime: { $lt: fields.endTime }, endTime: { $gt: fields.startTime } };
  if (exclude) query._id = { $ne: exclude };
  if (await Session.exists(query)) fail(409, "A session already occupies this location during that time");
}
exports.snapshot = async (req, res) => {
  const [expos, sessions, exhibitors, booths, bookings, placements, registrations, bookmarks, attendeeCount] = await Promise.all([
    Expo.find().sort({ date: 1 }).lean(),
    Session.find().sort({ startTime: 1 }).lean(),
    Exhibitor.find().select("companyName email phone description products status createdAt").sort({ createdAt: -1 }).lean(),
    Booth.find().sort({ boothNumber: 1 }).lean(),
    Booking.find().select("exhibitor booth status createdAt bookingDate").sort({ createdAt: -1 }).lean(),
    Placement.find().lean(),
    Registration.find().select("user expo session createdAt").populate("user", "name email").sort({ createdAt: -1 }).lean(),
    Bookmark.find().select("session").lean(),
    User.countDocuments({ role: "attendee" }),
  ]);
  res.json({ expos, sessions, exhibitors, booths, bookings, placements, registrations, bookmarks, attendeeCount,
    admin: { name: req.user.name, email: req.user.email }, refreshedAt: new Date() });
};
exports.createExpo = async (req, res) => res.status(201).json(await Expo.create(expoFields(req.body)));
exports.updateExpo = async (req, res) => {
  const expo = await find(Expo, req.params.id, "Expo");
  Object.assign(expo, expoFields(req.body));
  res.json(await expo.save());
};
exports.deleteExpo = async (req, res) => {
  const expo = await find(Expo, req.params.id, "Expo");
  if (await Session.exists({ expo: expo._id }) || await Placement.exists({ expo: expo._id }) ||
      await Registration.exists({ expo: expo._id })) fail(409, "Remove linked sessions, floor-plan placements and registrations first");
  await expo.deleteOne();
  res.json({ message: "Expo deleted" });
};
exports.createSession = async (req, res) => {
  const fields = await sessionFields(req.body);
  await ensureSessionSlot(fields);
  res.status(201).json(await Session.create(fields));
};
exports.updateSession = async (req, res) => {
  const session = await find(Session, req.params.id, "Session");
  const fields = await sessionFields(req.body);
  if (String(session.expo) !== String(fields.expo) && await Registration.exists({ session: session._id }))
    fail(409, "Cannot move a session with registrations to another expo");
  await ensureSessionSlot(fields, session._id);
  Object.assign(session, fields);
  await session.save();
  let warning;
  try {
    const users = new Set([
      ...(await Registration.distinct("user", { session: session._id })).map(String),
      ...(await Bookmark.distinct("user", { session: session._id })).map(String),
    ]);
    if (users.size) await Notification.insertMany([...users].map(user => ({
      user, session: session._id, title: "Session updated", message: session.topic + " has changed. Please check the latest schedule.", type: "schedule_change"
    })));
  } catch (error) {
    console.error("Admin schedule notification error:", error.message);
    warning = "Session saved, but some notifications could not be generated.";
  }
  res.json({ session, warning });
};
exports.deleteSession = async (req, res) => {
  const session = await find(Session, req.params.id, "Session");
  if (await Registration.exists({ session: session._id }) || await Bookmark.exists({ session: session._id }))
    fail(409, "Cannot delete a session with registrations or bookmarks");
  await Notification.deleteMany({ session: session._id });
  await session.deleteOne();
  res.json({ message: "Session deleted" });
};
exports.setExhibitorStatus = async (req, res) => {
  const exhibitor = await find(Exhibitor, req.params.id, "Exhibitor");
  const { status } = req.body;
  if (!["Approved", "Rejected", "Pending"].includes(status)) fail(400, "Invalid application status");
  if (status !== "Approved" && await Booking.exists({ exhibitor: exhibitor._id, status: "Confirmed" }))
    fail(409, "Release confirmed booth allocations before changing this approval");
  exhibitor.status = status;
  res.json(await exhibitor.save());
};
function boothFields(body) {
  const price = body.price;
  if (typeof price !== "number" || !Number.isFinite(price) || price < 0) fail(400, "Price must be a non-negative number");
  return { boothNumber: string(body.boothNumber, "Booth number", 50), size: string(body.size, "Size", 50), price };
}
exports.createBooth = async (req, res) => res.status(201).json(await Booth.create(boothFields(req.body)));
exports.updateBooth = async (req, res) => {
  const booth = await find(Booth, req.params.id, "Booth");
  Object.assign(booth, boothFields(req.body));
  res.json(await booth.save());
};
exports.deleteBooth = async (req, res) => {
  const booth = await find(Booth, req.params.id, "Booth");
  if (booth.status === "Booked" || await Booking.exists({ booth: booth._id }))
    fail(409, "A booth with booking history cannot be deleted");
  await Placement.deleteOne({ booth: booth._id });
  await booth.deleteOne();
  res.json({ message: "Booth deleted" });
};
exports.placeBooth = async (req, res) => {
  const booth = await find(Booth, req.params.id, "Booth");
  await find(Expo, req.body.expo, "Expo");
  const row = integer(req.body.row, "Row", 1, 20);
  const column = integer(req.body.column, "Column", 1, 20);
  const placement = await Placement.findOne({ booth: booth._id });
  if (placement && String(placement.expo) !== req.body.expo && (booth.status === "Booked" || await Booking.exists({ booth: booth._id, status: { $in: ["Pending", "Confirmed"] } })))
    fail(409, "Cannot move an actively booked or requested booth to another expo");
  if (placement && String(placement.expo) !== req.body.expo && placement.recordedVisits)
    fail(409, "Clear recorded visits before moving this booth to another expo");
  res.json(await Placement.findOneAndUpdate({ booth: booth._id }, {
    $set: { expo: req.body.expo, row, column },
  }, { upsert: true, new: true, runValidators: true, setDefaultsOnInsert: true }));
};
exports.removePlacement = async (req, res) => {
  const booth = await find(Booth, req.params.id, "Booth");
  if (booth.status === "Booked" || await Booking.exists({ booth: booth._id, status: { $in: ["Pending", "Confirmed"] } }))
    fail(409, "Release active bookings before removing a booth from its floor plan");
  const existing = await Placement.findOne({ booth: booth._id });
  if (existing?.recordedVisits) fail(409, "Clear recorded visits before removing a placement");
  await Placement.deleteOne({ booth: booth._id });
  res.json({ message: "Placement removed" });
};
exports.recordVisits = async (req, res) => {
  const booth = await find(Booth, req.params.id, "Booth");
  const recordedVisits = integer(req.body.recordedVisits, "Recorded visits", 0, 100000000);
  const placement = await Placement.findOneAndUpdate({ booth: booth._id }, { recordedVisits }, { new: true, runValidators: true });
  if (!placement) fail(404, "Place the booth on a floor plan first");
  res.json(placement);
};
// Atomically claim a booth first; roll back if booking creation/confirmation fails.
async function claimBooth(boothId) {
  const claimed = await Booth.findOneAndUpdate({ _id: boothId, status: "Available" }, { status: "Booked" }, { new: true });
  if (!claimed) fail(409, "Booth is no longer available");
}
async function restoreBooth(boothId) {
  if (!(await Booking.exists({ booth: boothId, status: "Confirmed" })))
    await Booth.updateOne({ _id: boothId, status: "Booked" }, { status: "Available" });
}
exports.assignBooth = async (req, res) => {
  const exhibitor = await find(Exhibitor, req.body.exhibitor, "Exhibitor");
  const booth = await find(Booth, req.body.booth, "Booth");
  if (exhibitor.status !== "Approved") fail(409, "Only approved exhibitors can receive booths");
  if (!await Placement.exists({ booth: booth._id })) fail(409, "Place the booth on an expo floor plan first");
  if (await Booking.exists({ booth: booth._id, status: "Confirmed" })) fail(409, "Booth already has a confirmed booking");
  await claimBooth(booth._id);
  let booking;
  try {
    booking = await Booking.findOneAndUpdate({ booth: booth._id, exhibitor: exhibitor._id, status: "Pending" },
      { status: "Confirmed" }, { new: true });
    if (!booking) booking = await Booking.create({ booth: booth._id, exhibitor: exhibitor._id, status: "Confirmed" });
  } catch (error) {
    await restoreBooth(booth._id);
    throw error;
  }
  res.status(201).json(booking);
};
exports.decideBooking = async (req, res) => {
  const booking = await find(Booking, req.params.id, "Booking");
  const { status } = req.body;
  if (status === "Confirmed") {
    if (booking.status !== "Pending") fail(409, "Only a pending request can be confirmed");
    const exhibitor = await Exhibitor.findById(booking.exhibitor);
    if (!exhibitor || exhibitor.status !== "Approved") fail(409, "Exhibitor must be approved");
    if (!await Placement.exists({ booth: booking.booth })) fail(409, "Place this booth on a floor plan first");
    if (await Booking.exists({ booth: booking.booth, status: "Confirmed" })) fail(409, "Booth already has a confirmed booking");
    await claimBooth(booking.booth);
    try {
      const result = await Booking.findOneAndUpdate({ _id: booking._id, status: "Pending" }, { status }, { new: true });
      if (!result) fail(409, "Booking was changed by another user");
      return res.json(result);
    } catch (error) {
      await restoreBooth(booking.booth);
      throw error;
    }
  }
  if (status !== "Cancelled" || !["Pending", "Confirmed"].includes(booking.status)) fail(400, "Invalid booking status transition");
  const result = await Booking.findOneAndUpdate({ _id: booking._id, status: booking.status }, { status }, { new: true });
  if (!result) fail(409, "Booking was changed by another user");
  if (booking.status === "Confirmed") await restoreBooth(booking.booth);
  res.json(result);
};
