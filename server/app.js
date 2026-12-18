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

// Routes
app.use("/api/auth", require("./routes/authRoutes"));           // Member 3
app.use("/api/attendee", require("./routes/attendeeRoutes"));   // Member 3
app.use("/api/feedback", require("./routes/feedbackRoutes"));   // Member 3
app.use("/api/admin", require("./routes/adminRoutes"));         // Member 1
app.use("/api/exhibitor", require("./routes/exhibitorRoutes")); // Member 2
app.use("/api/messages", require("./routes/messageRoutes"));    // Member 2

const port = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(port, () => {
    console.log("Server is Running on port " + port);
  });
});