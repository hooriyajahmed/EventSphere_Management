
const Exhibitor = require("../../models/Exhibitor");

// ---------- EXHIBITOR REGISTER ----------
const registerExhibitor = async (req, res) => {
    try {
        const {
            user,
            companyName,
            email,
            phone,
            description,
            products,
            logo
        } = req.body;

        if (!user || !companyName || !email || !phone) {
            return res.status(400).json({
                message: "User, companyName, email and phone are required"
            });
        }

        const existingExhibitor = await Exhibitor.findOne({
            $or: [{ user }, { email }]
        });

        if (existingExhibitor) {
            return res.status(400).json({
                message: "Exhibitor already registered"
            });
        }

        const data = await Exhibitor.create({
            user,
            companyName,
            email,
            phone,
            description,
            products,
            logo
        });

        res.status(201).json({
            message: "Exhibitor Registered Successfully",
            data
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// ---------- CREATE EXHIBITOR ----------
const createExhibitor = async (req, res) => {
    try {
        const data = await Exhibitor.create(req.body);
        res.status(201).json({ message: "Exhibitor Created Successfully", data });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getAllExhibitors = async (req, res) => {
    try {
        const data = await Exhibitor.find();
        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getSingleExhibitor = async (req, res) => {
    try {
        const data = await Exhibitor.findById(req.params.id);
        if (!data) return res.status(404).json({ message: "Exhibitor Not Found" });

        if (req.user.role === "exhibitor" && String(data.user) !== String(req.user._id)) {
            return res.status(403).json({ message: "Not authorized to view this exhibitor" });
        }

        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const updateExhibitor = async (req, res) => {
    try {
        const data = await Exhibitor.findByIdAndUpdate(req.params.id, req.body, {
            new: true, runValidators: true,
        });
        if (!data) return res.status(404).json({ message: "Exhibitor Not Found" });
        res.status(200).json({ message: "Exhibitor Updated Successfully", data });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const deleteExhibitor = async (req, res) => {
    try {
        const data = await Exhibitor.findByIdAndDelete(req.params.id);
        if (!data) return res.status(404).json({ message: "Exhibitor Not Found" });
        res.status(200).json({ message: "Exhibitor Deleted Successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// ---------- EXHIBITOR SELF ----------
const getMyExhibitor = async (req, res) => {
    try {
        const data = await Exhibitor.findOne({ user: req.user._id })
            .populate("user", "name email role");
        if (!data) return res.status(404).json({ message: "Exhibitor profile not found" });
        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const updateMyExhibitor = async (req, res) => {
    try {
        const data = await Exhibitor.findOneAndUpdate(
            { user: req.user._id }, req.body, { new: true, runValidators: true }
        );
        if (!data) return res.status(404).json({ message: "Exhibitor profile not found" });
        res.status(200).json({ message: "Exhibitor Updated Successfully", data });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    registerExhibitor,
    createExhibitor,
    getAllExhibitors,
    getSingleExhibitor,
    updateExhibitor,
    deleteExhibitor,
    getMyExhibitor,
    updateMyExhibitor
};
