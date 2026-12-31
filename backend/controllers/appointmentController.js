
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

    if (!propertyId || !appointmentDate || !appointmentTime) {
      return res.status(400).json({
        success: false,
        message: "Property, appointment date and time are required",
      });
    }

    if (!/^[0-9a-fA-F]{24}$/.test(propertyId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid property ID",
      });
    }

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

    if (!/^([01]\d|2[0-3]):([0-5]\d)$/.test(appointmentTime)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid time in HH:mm format",
      });
    }

    if (
      message !== undefined &&
      (typeof message !== "string" || message.length > 500)
    ) {
      return res.status(400).json({
        success: false,
        message: "Message must be a string of at most 500 characters",
      });
    }

    const property = await Property.findById(propertyId);

    if (!property || !property.isAvailable) {
      return res.status(404).json({
        success: false,
        message: "Property not found or unavailable",
      });
    }

    if (property.owner.toString() === req.user.id) {
      return res.status(400).json({
        success: false,
        message: "You cannot book an appointment for your own property",
      });
    }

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

// @desc    Get appointments booked by logged-in user
// @route   GET /api/appointments/my
// @access  Private
const getMyAppointments = async (req, res, next) => {
  try {
    const appointments = await Appointment.find({
      user: req.user.id,
    })
      .populate("property", "title price city address images")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: appointments.length,
      appointments,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get appointments for properties owned by logged-in user
// @route   GET /api/appointments/host
// @access  Private
const getHostAppointments = async (req, res, next) => {
  try {
    const properties = await Property.find({
      owner: req.user.id,
    }).select("_id");

    const propertyIds = properties.map((property) => property._id);

    const appointments = await Appointment.find({
      property: { $in: propertyIds },
    })
      .populate("property", "title price city address images")
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: appointments.length,
      appointments,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Confirm or cancel an appointment
// @route   PATCH /api/appointments/:id/status
// @access  Private (Property Owner Only)
const updateAppointmentStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const { id } = req.params;

    // Validate appointment ID
    if (!/^[0-9a-fA-F]{24}$/.test(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid appointment ID",
      });
    }

    // Validate requested status
    if (!["Confirmed", "Cancelled"].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Status must be Confirmed or Cancelled",
      });
    }

    // Find appointment and populate property owner
    const appointment = await Appointment.findById(id).populate({
      path: "property",
      select: "owner title",
    });

    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: "Appointment not found",
      });
    }

    // Check whether the property still exists
    if (!appointment.property) {
      return res.status(404).json({
        success: false,
        message: "The property associated with this appointment no longer exists",
      });
    }

    // Verify property ownership
    if (appointment.property.owner.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to update this appointment",
      });
    }

    // Prevent changes to cancelled or completed appointments
    if (
      appointment.status === "Cancelled" ||
      appointment.status === "Completed"
    ) {
      return res.status(400).json({
        success: false,
        message: "This appointment cannot be updated",
      });
    }

    // Prevent confirming an already confirmed appointment
    if (
      appointment.status === "Confirmed" &&
      status === "Confirmed"
    ) {
      return res.status(400).json({
        success: false,
        message: "Appointment is already confirmed",
      });
    }

    appointment.status = status;
    await appointment.save();

    res.status(200).json({
      success: true,
      message: `Appointment ${status.toLowerCase()} successfully`,
      appointment,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createAppointment,
  getMyAppointments,
  getHostAppointments,
  updateAppointmentStatus,
};
