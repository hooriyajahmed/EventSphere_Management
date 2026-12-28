const mongoose = require("mongoose");

const boothSchema = new mongoose.Schema({
    boothNumber: {
        type: String,
        required: true,
        unique: true
    },
    size: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    status: {
        type: String,
        enum: ["Available", "Booked"],
        default: "Available"
    }
}, { timestamps: true });

const Booth = mongoose.model("Booth", boothSchema);

module.exports = Booth;