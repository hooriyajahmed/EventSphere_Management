
const mongoose = require("mongoose");

const messageSchema = new mongoose.Schema({

    exhibitor: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Exhibitor",
        required: true
    },

    subject: {
        type: String,
        required: true
    },

    message: {
        type: String,
        required: true
    },

    sender: {
        type: String,
        enum: ["Exhibitor", "Admin"],
        required: true
    },

    status: {
        type: String,
        enum: ["Unread", "Read"],
        default: "Unread"
    }

}, { timestamps: true });

const Message = mongoose.model("Message", messageSchema);

module.exports = Message;
