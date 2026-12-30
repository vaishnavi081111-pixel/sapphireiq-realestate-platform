
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  createAppointment,
  getMyAppointments,
  getHostAppointments,
  updateAppointmentStatus,
} = require("../controllers/appointmentController");

// Book an appointment
router.post("/", protect, createAppointment);

// Get logged-in user's appointments
router.get("/my", protect, getMyAppointments);

// Get appointments for properties owned by logged-in user
router.get("/host", protect, getHostAppointments);

// Confirm or cancel an appointment
router.patch("/:id/status", protect, updateAppointmentStatus);

module.exports = router;
