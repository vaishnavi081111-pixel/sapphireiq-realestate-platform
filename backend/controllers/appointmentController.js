
const Appointment = require("../models/Appointment");
const Property = require("../models/Property");

// @desc    Book a property appointment
// @route   POST /api/appointments
// @access  Private
const createAppointment = async (req, res, next) => {
  try {
    const {
      propertyId,
      appointmentDate,
      appointmentTime,
      message,
    } = req.body;

    // Validate required fields
    if (!propertyId || !appointmentDate || !appointmentTime) {
      return res.status(400).json({
        success: false,
        message: "Property, appointment date and time are required",
      });
    }

    // Validate MongoDB property ID
    if (!/^[0-9a-fA-F]{24}$/.test(propertyId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid property ID",
      });
    }

    // Validate appointment date
    const selectedDate = new Date(appointmentDate);

    if (
      Number.isNaN(selectedDate.getTime()) ||
      selectedDate <= new Date()
    ) {
      return res.status(400).json({
        success: false,
        message: "Please select a future appointment date",
      });
    }

    // Validate time (24-hour format)
    if (!/^([01]\d|2[0-3]):([0-5]\d)$/.test(appointmentTime)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid time in HH:mm format",
      });
    }

    // Validate message
    if (
      message !== undefined &&
      (typeof message !== "string" || message.length > 500)
    ) {
      return res.status(400).json({
        success: false,
        message: "Message must be a string of at most 500 characters",
      });
    }

    // Find property
    const property = await Property.findById(propertyId);

    if (!property || !property.isAvailable) {
      return res.status(404).json({
        success: false,
        message: "Property not found or unavailable",
      });
    }

    // Prevent owners from booking their own property
    if (property.owner.toString() === req.user.id) {
      return res.status(400).json({
        success: false,
        message: "You cannot book an appointment for your own property",
      });
    }

    // Create appointment
    const appointment = await Appointment.create({
      property: propertyId,
      user: req.user.id,
      appointmentDate: selectedDate,
      appointmentTime,
      message: message?.trim() || "",
    });

    res.status(201).json({
      success: true,
      message: "Appointment booked successfully",
      appointment,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createAppointment,
};
