
const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({

    exhibitor: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Exhibitor",
        required: true
    },

    booth: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Booth",
        required: true
    },

    bookingDate: {
        type: Date,
        default: Date.now
    },

    status: {
        type: String,
        enum: ["Pending", "Confirmed", "Cancelled"],
        default: "Pending"
    }

}, { timestamps: true });

const Booking = mongoose.model("Booking", bookingSchema);

module.exports = Booking;
