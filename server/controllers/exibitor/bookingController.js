const Booking = require("../../models/Booking");
const Booth = require("../../models/Booth");
const Exhibitor = require("../../models/Exhibitor");

// CREATE BOOKING — token se exhibitor ID
const createBooking = async (req, res) => {
    try {
        const { booth } = req.body;

        const exhibitorDoc = await Exhibitor.findOne({ user: req.user._id });
        if (!exhibitorDoc) {
            return res.status(404).json({ message: "Exhibitor profile not found" });
        }

        if (exhibitorDoc.status !== "Approved") {
            return res.status(403).json({ message: "Your exhibitor account is not approved yet" });
        }

        const boothData = await Booth.findById(booth);
        if (!boothData) return res.status(404).json({ message: "Booth Not Found" });
        if (boothData.status === "Booked") {
            return res.status(400).json({ message: "This Booth Is Already Booked" });
        }

        const existing = await Booking.findOne({
            exhibitor: exhibitorDoc._id, booth,
            status: { $in: ["Pending", "Confirmed"] }
        });
        if (existing) {
            return res.status(400).json({ message: "You already have an active booking for this booth" });
        }

        const data = await Booking.create({ exhibitor: exhibitorDoc._id, booth });
        res.status(201).json({ message: "Booking Created Successfully", data });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const approveBooking = async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id);
        if (!booking) return res.status(404).json({ message: "Booking Not Found" });
        if (booking.status !== "Pending") return res.status(400).json({ message: "Booking Is Not Pending" });

        const boothData = await Booth.findById(booking.booth);
        if (!boothData) return res.status(404).json({ message: "Booth Not Found" });
        if (boothData.status === "Booked") return res.status(400).json({ message: "Booth Is Already Booked" });

        booking.status = "Confirmed";
        await booking.save();
        boothData.status = "Booked";
        await boothData.save();

        res.status(200).json({ message: "Booking Approved Successfully", data: booking });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const rejectBooking = async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id);
        if (!booking) return res.status(404).json({ message: "Booking Not Found" });
        if (booking.status !== "Pending") return res.status(400).json({ message: "Booking Is Not Pending" });

        booking.status = "Cancelled";
        await booking.save();
        res.status(200).json({ message: "Booking Rejected Successfully", data: booking });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getAllBookings = async (req, res) => {
    try {
        const data = await Booking.find().populate("exhibitor").populate("booth");
        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getSingleBooking = async (req, res) => {
    try {
        const data = await Booking.findById(req.params.id).populate("exhibitor").populate("booth");
        if (!data) return res.status(404).json({ message: "Booking Not Found" });
        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const updateBooking = async (req, res) => {
    try {
        const data = await Booking.findByIdAndUpdate(req.params.id, req.body, {
            new: true, runValidators: true
        });
        if (!data) return res.status(404).json({ message: "Booking Not Found" });
        res.status(200).json({ message: "Booking Updated Successfully", data });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const deleteBooking = async (req, res) => {
    try {
        const data = await Booking.findByIdAndDelete(req.params.id);
        if (!data) return res.status(404).json({ message: "Booking Not Found" });
        res.status(200).json({ message: "Booking Deleted Successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// MY BOOKINGS — exhibitor apni bookings dekhe
const getMyBookings = async (req, res) => {
    try {
        const exhibitorDoc = await Exhibitor.findOne({ user: req.user._id });
        if (!exhibitorDoc) {
            return res.status(404).json({ message: "Exhibitor profile not found" });
        }
        const data = await Booking.find({ exhibitor: exhibitorDoc._id }).populate("booth");
        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    createBooking, getAllBookings, getSingleBooking,
    updateBooking, deleteBooking, approveBooking, rejectBooking,
    getMyBookings
};