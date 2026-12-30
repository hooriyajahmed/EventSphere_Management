const router = require("express").Router();
const { protect, authorize } = require("../../middleware/authMiddleware");
const c = require("../controllers/adminDashboardController");

router.use(protect, authorize("admin"));
router.get("/dashboard", c.snapshot);
router.post("/expos", c.createExpo);
router.put("/expos/:id", c.updateExpo);
router.delete("/expos/:id", c.deleteExpo);
router.post("/sessions", c.createSession);
router.put("/sessions/:id", c.updateSession);
router.delete("/sessions/:id", c.deleteSession);
router.patch("/exhibitors/:id/status", c.setExhibitorStatus);
router.post("/booths", c.createBooth);
router.put("/booths/:id", c.updateBooth);
router.delete("/booths/:id", c.deleteBooth);
router.put("/booths/:id/placement", c.placeBooth);
router.delete("/booths/:id/placement", c.removePlacement);
router.patch("/booths/:id/visits", c.recordVisits);
router.post("/allocations", c.assignBooth);
router.patch("/bookings/:id/status", c.decideBooking);

router.use((err, req, res, next) => {
  if (res.headersSent) return next(err);
  if (err.status) return res.status(err.status).json({ message: err.message });
  if (err.code === 11000) return res.status(409).json({ message: "This booth number or floor-plan cell is already in use." });
  if (err.name === "ValidationError" || err.name === "CastError") return res.status(400).json({ message: "Invalid or missing input." });
  console.error("Admin dashboard error:", err);
  res.status(500).json({ message: "Dashboard operation failed. Please refresh and try again." });
});
module.exports = router;
