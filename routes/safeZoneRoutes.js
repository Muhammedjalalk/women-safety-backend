// const express = require("express");
// const router = express.Router();
// const {
//   addSafeZone,
//   getAllSafeZones,
//   getNearbySafeZones,
//   updateSafeZone,
//   deleteSafeZone
// } = require("../controllers/safeZoneController");
// const { protect } = require("../middleware/authMiddleware");

// // Add safe zone — admin only
// router.post("/", protect, addSafeZone);

// // Get all safe zones
// router.get("/", protect, getAllSafeZones);

// // Get nearby safe zones
// router.get("/nearby", protect, getNearbySafeZones);

// // Update safe zone — admin only
// router.put("/:id", protect, updateSafeZone);

// // Delete safe zone — admin only
// router.delete("/:id", protect, deleteSafeZone);
// const { protect, authorizeRoles } = require("../middleware/authMiddleware");

// // Admin only
// router.post("/", protect, authorizeRoles("admin"), addSafeZone);
// router.put("/:id", protect, authorizeRoles("admin"), updateSafeZone);
// router.delete("/:id", protect, authorizeRoles("admin"), deleteSafeZone);

// // Anyone logged in
// router.get("/", protect, getAllSafeZones);
// router.get("/nearby", protect, getNearbySafeZones);

// module.exports = router;
const express = require("express");
const router = express.Router();
const {
  addSafeZone, getAllSafeZones,
  getNearbySafeZones, updateSafeZone, deleteSafeZone
} = require("../controllers/safeZoneController");
const { protect, authorizeRoles } = require("../middleware/authMiddleware");
const validate = require("../middleware/validate");
const { safeZoneValidator } = require("../middleware/validators");

router.post("/", protect, authorizeRoles("admin"), safeZoneValidator, validate, addSafeZone);
router.get("/", protect, getAllSafeZones);
router.get("/nearby", protect, getNearbySafeZones);
router.put("/:id", protect, authorizeRoles("admin"), updateSafeZone);
router.delete("/:id", protect, authorizeRoles("admin"), deleteSafeZone);

module.exports = router;