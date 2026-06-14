const express = require("express");
const router = express.Router();
const {
  registerVolunteer,
  getVolunteers,
  verifyVolunteer,
  updateVolunteerLocation,
  updateVolunteerStatus
} = require("../controllers/volunteerController");
const { protect, authorizeRoles } = require("../middleware/authMiddleware");

// Register as volunteer — any logged in user
router.post("/register", protect, registerVolunteer);

// Get all volunteers — admin only
router.get("/", protect, authorizeRoles("admin"), getVolunteers);

// Verify volunteer — admin only
router.put("/:id/verify", protect, authorizeRoles("admin"), verifyVolunteer);

// Update volunteer location — volunteer only
router.put("/location", protect, updateVolunteerLocation);

// Update volunteer status — volunteer only
router.put("/status", protect, updateVolunteerStatus);

module.exports = router;