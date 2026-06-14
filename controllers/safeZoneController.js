const SafeZone = require("../models/SafeZone");

// 1. Add Safe Zone — Admin only
const addSafeZone = async (req, res) => {
  try {
    const { name, type, lat, lng, address, phone } = req.body;

    if (!name || !type || !lat || !lng) {
      return res.status(400).json({
        message: "name, type, lat and lng are required"
      });
    }

    const safeZone = await SafeZone.create({
      name,
      type,
      location: { lat, lng },
      address,
      phone
    });

    res.status(201).json({
      message: "Safe zone added successfully",
      safeZone
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 2. Get All Safe Zones
const getAllSafeZones = async (req, res) => {
  try {
    const safeZones = await SafeZone.find({ isActive: true })
      .sort({ createdAt: -1 });

    res.status(200).json({ safeZones });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 3. Get Nearby Safe Zones
const getNearbySafeZones = async (req, res) => {
  try {
    const { lat, lng } = req.query;

    if (!lat || !lng) {
      return res.status(400).json({
        message: "lat and lng query params are required"
      });
    }

    const userLat = parseFloat(lat);
    const userLng = parseFloat(lng);

    const safeZones = await SafeZone.find({ isActive: true });

    // Calculate distance using Haversine formula
    const getDistance = (lat1, lng1, lat2, lng2) => {
      const R = 6371; // Earth radius in km
      const dLat = ((lat2 - lat1) * Math.PI) / 180;
      const dLng = ((lng2 - lng1) * Math.PI) / 180;
      const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos((lat1 * Math.PI) / 180) *
        Math.cos((lat2 * Math.PI) / 180) *
        Math.sin(dLng / 2) *
        Math.sin(dLng / 2);
      const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
      return R * c;
    };

    const nearby = safeZones
      .map((zone) => ({
        ...zone._doc,
        distance: getDistance(
          userLat,
          userLng,
          zone.location.lat,
          zone.location.lng
        ).toFixed(2)
      }))
      .filter((zone) => zone.distance <= 10) // within 10km
      .sort((a, b) => a.distance - b.distance);

    res.status(200).json({ safeZones: nearby });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 4. Update Safe Zone — Admin only
const updateSafeZone = async (req, res) => {
  try {
    const { name, type, lat, lng, address, phone, isActive } = req.body;

    const safeZone = await SafeZone.findById(req.params.id);

    if (!safeZone) {
      return res.status(404).json({ message: "Safe zone not found" });
    }

    safeZone.name = name || safeZone.name;
    safeZone.type = type || safeZone.type;
    safeZone.address = address || safeZone.address;
    safeZone.phone = phone || safeZone.phone;
    if (lat && lng) safeZone.location = { lat, lng };
    if (isActive !== undefined) safeZone.isActive = isActive;

    await safeZone.save();

    res.status(200).json({
      message: "Safe zone updated successfully",
      safeZone
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 5. Delete Safe Zone — Admin only
const deleteSafeZone = async (req, res) => {
  try {
    const safeZone = await SafeZone.findById(req.params.id);

    if (!safeZone) {
      return res.status(404).json({ message: "Safe zone not found" });
    }

    await safeZone.deleteOne();

    res.status(200).json({
      message: "Safe zone deleted successfully"
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  addSafeZone,
  getAllSafeZones,
  getNearbySafeZones,
  updateSafeZone,
  deleteSafeZone
};