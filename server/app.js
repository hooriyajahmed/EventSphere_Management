require("dotenv").config();
const express = require("express");
const cors = require("cors");
const bodyparser = require("body-parser");

const connectDB = require("./config/db");
const app = express();

app.use(cors());
app.use(bodyparser.json());

app.get("/", (req, res) => {
  res.send("EventSphere API is Running");
});

const appMiddleware = require("./middleware/appMiddleware");

// MIDDLEWARE
appMiddleware(app);

// ================= MODULAR ROUTES =================

// Auth (register, login, forgot, reset, me) — UNCHANGED
app.use("/api/auth", require("./routes/authRoutes"));

// Attendee (registrations, bookmarks, notifications) — UNCHANGED
app.use("/api/attendee", require("./routes/attendee/attendeeRoutes"));

// Feedback (attendee + admin) — UNCHANGED
app.use("/api/feedback", require("./routes/attendee/feedbackRoutes"));

// Admin (admin-only) — UNCHANGED
app.use("/api/admin", require("./routes/admin/adminRoutes"));

// Exhibitor — SAB KUCH YAHAN (exhibitor, booth, booking, message)
app.use("/api/exhibitor", require("./routes/exhibitor/exhibitorRoutes"));

const port = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(port, () => {
    console.log("Server is Running on port " + port);
  });
});