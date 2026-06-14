// const express = require("express");
// const router = express.Router();
// const {
//   createAlert,
//   getAlerts,
//   getNearbyAlerts,
//   acceptAlert,
//   updateAlertStatus,
//   getMyAlerts
// } = require("../controllers/alertController");
// const { protect } = require("../middleware/authMiddleware");

// // User — trigger SOS alert
// router.post("/", protect, createAlert);

// // User — own alert history
// router.get("/my", protect, getMyAlerts);

// // Volunteer — see nearby pending alerts
// router.get("/nearby", protect, getNearbyAlerts);

// // Admin — see all alerts
// router.get("/", protect, getAlerts);

// // Volunteer — accept a pending alert
// router.put("/:id/accept", protect, acceptAlert);

// // Volunteer/Admin — update alert status
// router.put("/:id/status", protect, updateAlertStatus);
// const { protect, authorizeRoles } = require("../middleware/authMiddleware");

// // Admin only
// router.get("/", protect, authorizeRoles("admin"), getAlerts);

// // User only
// router.post("/", protect, authorizeRoles("user"), createAlert);
// router.get("/my", protect, authorizeRoles("user"), getMyAlerts);

// // Volunteer only
// router.get("/nearby", protect, authorizeRoles("volunteer"), getNearbyAlerts);
// router.put("/:id/accept", protect, authorizeRoles("volunteer"), acceptAlert);
// router.put("/:id/status", protect, authorizeRoles("volunteer", "admin"), updateAlertStatus);

// module.exports = router;

const express = require("express");
const router = express.Router();
const {
  createAlert,
  getAlerts,
  getNearbyAlerts,
  acceptAlert,
  updateAlertStatus,
  getMyAlerts
} = require("../controllers/alertController");
const { protect, authorizeRoles } = require("../middleware/authMiddleware");
const validate = require("../middleware/validate");
const { createAlertValidator } = require("../middleware/validators");

// Admin only
router.get("/", protect, authorizeRoles("admin"), getAlerts);

// User only
router.post("/", protect, authorizeRoles("user"), createAlertValidator, validate, createAlert);
router.get("/my", protect, authorizeRoles("user"), getMyAlerts);

// Volunteer only
router.get("/nearby", protect, authorizeRoles("volunteer"), getNearbyAlerts);
router.put("/:id/accept", protect, authorizeRoles("volunteer"), acceptAlert);
router.put("/:id/status", protect, authorizeRoles("volunteer", "admin"), updateAlertStatus);

module.exports = router;