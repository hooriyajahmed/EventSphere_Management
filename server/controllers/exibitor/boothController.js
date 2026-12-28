
const Booth = require("../../models/Booth");

// CREATE BOOTH
const createBooth = async (req, res) => {
    try {
        const data = await Booth.create(req.body);

        res.status(201).json({
            message: "Booth Created Successfully",
            data: data
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// GET ALL BOOTHS
const getAllBooths = async (req, res) => {
    try {
        const data = await Booth.find();
        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// GET SINGLE BOOTH
const getSingleBooth = async (req, res) => {
    try {
        const data = await Booth.findById(req.params.id);

        if (!data) {
            return res.status(404).json({ message: "Booth Not Found" });
        }

        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// UPDATE BOOTH
const updateBooth = async (req, res) => {
    try {
        const data = await Booth.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!data) {
            return res.status(404).json({ message: "Booth Not Found" });
        }

        res.status(200).json({
            message: "Booth Updated Successfully",
            data: data
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// DELETE BOOTH
const deleteBooth = async (req, res) => {
    try {
        const data = await Booth.findByIdAndDelete(req.params.id);

        if (!data) {
            return res.status(404).json({ message: "Booth Not Found" });
        }

        res.status(200).json({
            message: "Booth Deleted Successfully"
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    createBooth,
    getAllBooths,
    getSingleBooth,
    updateBooth,
    deleteBooth
};
