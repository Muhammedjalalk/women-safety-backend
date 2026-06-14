const Alert = require("../models/Alert");

// 1. Create SOS Alert — User triggers emergency
const createAlert = async (req, res) => {
  try {
    const { lat, lng, address, description } = req.body;

    if (!lat || !lng) {
      return res.status(400).json({ message: "Location (lat, lng) is required" });
    }

    const alert = await Alert.create({
      userId: req.user.id,
      location: { lat, lng, address },
      description
    });

    res.status(201).json({
      message: "SOS Alert created successfully",
      alert
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 2. Get All Alerts — Admin only
const getAlerts = async (req, res) => {
  try {
    const alerts = await Alert.find()
      .populate("userId", "name email phone")
      .populate("responderId", "name email phone")
      .sort({ createdAt: -1 });

    res.status(200).json({ alerts });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 3. Get Nearby Alerts — Volunteer sees pending alerts
const getNearbyAlerts = async (req, res) => {
  try {
    const alerts = await Alert.find({ status: "pending" })
      .populate("userId", "name phone")
      .sort({ createdAt: -1 });

    res.status(200).json({ alerts });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 4. Accept Alert — Volunteer accepts a pending alert
const acceptAlert = async (req, res) => {
  try {
    const alert = await Alert.findById(req.params.id);

    if (!alert) {
      return res.status(404).json({ message: "Alert not found" });
    }

    if (alert.status !== "pending") {
      return res.status(400).json({ message: "Alert is no longer pending" });
    }

    alert.status = "active";
    alert.responderId = req.user.id;
    await alert.save();

    res.status(200).json({
      message: "Alert accepted successfully",
      alert
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 5. Update Alert Status — Volunteer/Admin marks resolved
const updateAlertStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const validStatuses = ["active", "resolved", "cancelled"];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ message: "Invalid status value" });
    }

    const alert = await Alert.findById(req.params.id);

    if (!alert) {
      return res.status(404).json({ message: "Alert not found" });
    }

    alert.status = status;
    if (status === "resolved") {
      alert.resolvedAt = new Date();
    }
    await alert.save();

    res.status(200).json({
      message: "Alert status updated",
      alert
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 6. Get My Alerts — User's own alert history
const getMyAlerts = async (req, res) => {
  try {
    const alerts = await Alert.find({ userId: req.user.id })
      .populate("responderId", "name phone")
      .sort({ createdAt: -1 });

    res.status(200).json({ alerts });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createAlert,
  getAlerts,
  getNearbyAlerts,
  acceptAlert,
  updateAlertStatus,
  getMyAlerts
};