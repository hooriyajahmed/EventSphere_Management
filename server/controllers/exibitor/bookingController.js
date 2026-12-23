const Booking = require("../../models/Booking");
const Booth = require("../../models/Booth");

// CREATE BOOKING

const createBooking = async (req, res) => {
    try {
        const { exhibitor, booth } = req.body;

        const boothData = await Booth.findById(booth);

        if (!boothData) {
            return res.status(404).json({
                message: "Booth Not Found"
            });
        }

        if (boothData.status === "Booked") {
            return res.status(400).json({
                message: "This Booth Is Already Booked"
            });
        }

        const data = await Booking.create({
            exhibitor,
            booth
        });

        res.status(201).json({
            message: "Booking Created Successfully",
            data: data
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

const approveBooking = async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id);

        if (!booking) {
            return res.status(404).json({
                message: "Booking Not Found"
            });
        }

        if (booking.status !== "Pending") {
            return res.status(400).json({
                message: "Booking Is Not Pending"
            });
        }

        const boothData = await Booth.findById(booking.booth);

        if (!boothData) {
            return res.status(404).json({
                message: "Booth Not Found"
            });
        }

        if (boothData.status === "Booked") {
            return res.status(400).json({
                message: "Booth Is Already Booked"
            });
        }

        booking.status = "Confirmed";
        await booking.save();

        boothData.status = "Booked";
        await boothData.save();

        res.status(200).json({
            message: "Booking Approved Successfully",
            data: booking
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

const rejectBooking = async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id);

        if (!booking) {
            return res.status(404).json({
                message: "Booking Not Found"
            });
        }

        if (booking.status !== "Pending") {
            return res.status(400).json({
                message: "Booking Is Not Pending"
            });
        }

        booking.status = "Cancelled";
        await booking.save();

        res.status(200).json({
            message: "Booking Rejected Successfully",
            data: booking
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// FETCH ALL BOOKINGS
const getAllBookings = async (req, res) => {
    try {
        const data = await Booking.find()
            .populate("exhibitor")
            .populate("booth");

        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// FETCH SINGLE BOOKING
const getSingleBooking = async (req, res) => {
    try {
        const data = await Booking.findById(req.params.id)
            .populate("exhibitor")
            .populate("booth");

        if (!data) {
            return res.status(404).json({
                message: "Booking Not Found"
            });
        }

        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// UPDATE BOOKING
const updateBooking = async (req, res) => {
    try {
        const data = await Booking.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!data) {
            return res.status(404).json({
                message: "Booking Not Found"
            });
        }

        res.status(200).json({
            message: "Booking Updated Successfully",
            data: data
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// DELETE BOOKING
const deleteBooking = async (req, res) => {
    try {
        const data = await Booking.findByIdAndDelete(req.params.id);

        if (!data) {
            return res.status(404).json({
                message: "Booking Not Found"
            });
        }

        res.status(200).json({
            message: "Booking Deleted Successfully"
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    createBooking,
    getAllBookings,
    getSingleBooking,
    updateBooking,
    deleteBooking,
    approveBooking,
    rejectBooking
};
