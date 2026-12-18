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
app.use("/api/auth", require("./routes/authRoutes"));                         
app.use("/api/attendee", require("./routes/attendee/attendeeRoutes"));        
app.use("/api/feedback", require("./routes/attendee/feedbackRoutes"));        
app.use("/api/admin", require("./routes/admin/adminRoutes"));                
app.use("/api/exhibitor", require("./routes/exhibitor/exhibitorRoutes"));     
app.use("/api/messages", require("./routes/exhibitor/messageRoutes"));     

const port = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(port, () => {
    console.log("Server is Running on port " + port);
  });
});