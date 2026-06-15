const Alert = require("../models/Alert");

// 1. Create SOS Alert — User triggers emergency
const createAlert = async (req, res) => {
  try {
    if (!req.body) {
      return res.status(400).json({ message: "Request body is missing" });
    }

    const { lat, lng, address, description } = req.body;

    if (!lat || !lng) {
      return res.status(400).json({ message: "Location (lat, lng) is required" });
    }

    const alert = await Alert.create({
      userId: req.user.id,
      location: { lat, lng, address },
      description
    });

    // ✅ Populate user details
    const populatedAlert = await Alert.findById(alert._id)
      .populate("userId", "name phone email");

    // ✅ Emit to all volunteers in real-time
    const io = req.app.get("io");
    io.to("volunteer").emit("newAlert", {
      message: "🚨 New SOS Alert!",
      alert: populatedAlert
    });

    res.status(201).json({
      message: "SOS Alert created successfully",
      alert: populatedAlert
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

    // ✅ Notify user their alert was accepted
    const io = req.app.get("io");
    io.to("user").emit("alertAccepted", {
      message: "✅ A volunteer has accepted your SOS alert!",
      alertId: alert._id
    });

    res.status(200).json({
      message: "Alert accepted successfully",
      alert
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 5. Update Alert Status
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

    // ✅ Notify user alert status changed
    const io = req.app.get("io");
    io.to("user").emit("alertStatusUpdated", {
      message: `Alert marked as ${status}`,
      alertId: alert._id,
      status
    });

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