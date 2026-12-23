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

// Exibitor
const {
    createExhibitor,
    getAllExhibitors,
    getSingleExhibitor,
    updateExhibitor,
    deleteExhibitor
} = require("./controllers/exibitor/exhibitorController");

// Booth
const {
    createBooth,
    getAllBooths,
    getSingleBooth,
    updateBooth,
    deleteBooth
} = require("./controllers/exibitor/boothController");

// Booking
const {
    createBooking,
    getAllBookings,
    getSingleBooking,
    updateBooking,
    deleteBooking,
    approveBooking,
rejectBooking
} = require("./controllers/exibitor/bookingController");

// Message
const {
    createMessage,
    getAllMessages,
    getSingleMessage,
    updateMessage,
    deleteMessage
} = require("./controllers/exibitor/messageController");


// MIDDLEWARE
appMiddleware(app);

// ================= EXHIBITOR APIs =================

// CREATE EXHIBITOR
app.post("/createExhibitor/register", createExhibitor);

// FETCH ALL EXHIBITORS
app.get("/allfetch", getAllExhibitors);

// FETCH SINGLE EXHIBITOR
app.get("/fetch/:id", getSingleExhibitor);

// UPDATE EXHIBITOR
app.put("/updateExhibitor/:id", updateExhibitor);

// DELETE EXHIBITOR
app.delete("/deleteExhibitor/:id", deleteExhibitor);

// ================= BOOTH APIs =================

// CREATE BOOTH
app.post("/createBooth", createBooth);

// FETCH ALL BOOTHS
app.get("/allBooths", getAllBooths);

// FETCH SINGLE BOOTH
app.get("/fetchbooth/:id", getSingleBooth);

// UPDATE BOOTH
app.put("/updatebooth/:id", updateBooth);

// DELETE BOOTH
app.delete("/deletebooth/:id", deleteBooth);

// Booking

// CREATE BOOKING
app.post("/createBooking", createBooking);

// FETCH ALL BOOKINGS
app.get("/allBookings", getAllBookings);

// FETCH SINGLE BOOKING
app.get("/fetchbooking/:id", getSingleBooking);

// UPDATE BOOKING
app.put("/updatebooking/:id", updateBooking);

// DELETE BOOKING
app.delete("/deletebooking/:id", deleteBooking);

app.put("/approvebooking/:id", approveBooking);
app.put("/rejectbooking/:id", rejectBooking);

// CREATE MESSAGE
app.post("/createMessage", createMessage);

// FETCH ALL MESSAGES
app.get("/allMessages", getAllMessages);

// FETCH SINGLE MESSAGE
app.get("/fetchmessage/:id", getSingleMessage);

// UPDATE MESSAGE
app.put("/updatemessage/:id", updateMessage);

// DELETE MESSAGE
app.delete("/deletemessage/:id", deleteMessage);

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