
const Message = require("../../models/Message");

// CREATE MESSAGE
const createMessage = async (req, res) => {
    try {
        const data = await Message.create(req.body);

        res.status(201).json({
            message: "Message Created Successfully",
            data: data
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// FETCH ALL MESSAGES
const getAllMessages = async (req, res) => {
    try {
        const data = await Message.find().populate("exhibitor");

        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// FETCH SINGLE MESSAGE
const getSingleMessage = async (req, res) => {
    try {
        const data = await Message.findById(req.params.id)
            .populate("exhibitor");

        if (!data) {
            return res.status(404).json({
                message: "Message Not Found"
            });
        }

        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// UPDATE MESSAGE
const updateMessage = async (req, res) => {
    try {
        const data = await Message.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!data) {
            return res.status(404).json({
                message: "Message Not Found"
            });
        }

        res.status(200).json({
            message: "Message Updated Successfully",
            data: data
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// DELETE MESSAGE
const deleteMessage = async (req, res) => {
    try {
        const data = await Message.findByIdAndDelete(req.params.id);

        if (!data) {
            return res.status(404).json({
                message: "Message Not Found"
            });
        }

        res.status(200).json({
            message: "Message Deleted Successfully"
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    createMessage,
    getAllMessages,
    getSingleMessage,
    updateMessage,
    deleteMessage
};
