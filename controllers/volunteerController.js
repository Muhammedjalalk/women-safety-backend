const Volunteer = require("../models/Volunteer");
const User = require("../models/User");

// 1. Register as Volunteer
const registerVolunteer = async (req, res) => {
  try {
    const existing = await Volunteer.findOne({ userId: req.user.id });

    if (existing) {
      return res.status(400).json({
        message: "Already registered as volunteer"
      });
    }

    const volunteer = await Volunteer.create({
      userId: req.user.id
    });

    res.status(201).json({
      message: "Volunteer registered successfully",
      volunteer
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 2. Get All Volunteers — Admin only
const getVolunteers = async (req, res) => {
  try {
    const volunteers = await Volunteer.find()
      .populate("userId", "name email phone")
      .sort({ createdAt: -1 });

    res.status(200).json({ volunteers });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 3. Verify Volunteer — Admin only
const verifyVolunteer = async (req, res) => {
  try {
    const volunteer = await Volunteer.findById(req.params.id);

    if (!volunteer) {
      return res.status(404).json({ message: "Volunteer not found" });
    }

    volunteer.isVerified = true;
    await volunteer.save();

    res.status(200).json({
      message: "Volunteer verified successfully",
      volunteer
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 4. Update Volunteer Location
const updateVolunteerLocation = async (req, res) => {
  try {
    const { lat, lng, address } = req.body;

    if (!lat || !lng) {
      return res.status(400).json({
        message: "lat and lng are required"
      });
    }

    const volunteer = await Volunteer.findOne({ userId: req.user.id });

    if (!volunteer) {
      return res.status(404).json({
        message: "Volunteer profile not found"
      });
    }

    volunteer.location = { lat, lng, address };
    await volunteer.save();

    res.status(200).json({
      message: "Location updated successfully",
      volunteer
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 5. Update Volunteer Status
const updateVolunteerStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const validStatuses = ["available", "busy", "offline"];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ message: "Invalid status value" });
    }

    const volunteer = await Volunteer.findOne({ userId: req.user.id });

    if (!volunteer) {
      return res.status(404).json({
        message: "Volunteer profile not found"
      });
    }

    volunteer.status = status;
    await volunteer.save();

    res.status(200).json({
      message: "Status updated successfully",
      volunteer
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  registerVolunteer,
  getVolunteers,
  verifyVolunteer,
  updateVolunteerLocation,
  updateVolunteerStatus
};