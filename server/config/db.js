const mongoose = require("mongoose");
require("dotenv").config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.DB_URL);
    console.log("MongoDB is Connected");
  } catch (error) {
    console.log("MongoDB is not Connected:", error.message);
    process.exit(1); // DB nahi to server band
  }
};

module.exports = connectDB;