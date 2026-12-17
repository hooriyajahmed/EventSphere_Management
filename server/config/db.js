const mongoose = require("mongoose");
require("dotenv").config();

mongoose.connect(process.env.DB_URL);

mongoose.connection.on("connected", () => {
  console.log("MongoDB is Connected");
});

mongoose.connection.on("error", (error) => {
  console.log("MongoDB is not Connected", error);
});

module.exports = mongoose;