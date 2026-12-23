
const Exhibitor = require("../../models/Exhibitor");

// CREATE EXHIBITOR
const createExhibitor = async (req, res) => {
    try {
        const data = await Exhibitor.create(req.body);

        res.status(201).json({
            message: "Exhibitor Created Successfully",
            data: data
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// FETCH ALL EXHIBITORS
const getAllExhibitors = async (req, res) => {
    try {
        const data = await Exhibitor.find();

        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// FETCH SINGLE EXHIBITOR
const getSingleExhibitor = async (req, res) => {
    try {
        const data = await Exhibitor.findById(req.params.id);

        if (!data) {
            return res.status(404).json({
                message: "Exhibitor Not Found"
            });
        }

        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// UPDATE EXHIBITOR
const updateExhibitor = async (req, res) => {
    try {
        const data = await Exhibitor.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!data) {
            return res.status(404).json({
                message: "Exhibitor Not Found"
            });
        }

        res.status(200).json({
            message: "Exhibitor Updated Successfully",
            data: data
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// DELETE EXHIBITOR
const deleteExhibitor = async (req, res) => {
    try {
        const data = await Exhibitor.findByIdAndDelete(req.params.id);

        if (!data) {
            return res.status(404).json({
                message: "Exhibitor Not Found"
            });
        }

        res.status(200).json({
            message: "Exhibitor Deleted Successfully"
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    createExhibitor,
    getAllExhibitors,
    getSingleExhibitor,
    updateExhibitor,
    deleteExhibitor
};
