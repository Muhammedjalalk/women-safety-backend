// const express = require("express");
// const router = express.Router();
// const {
//   addContact,
//   getContacts,
//   updateContact,
//   deleteContact
// } = require("../controllers/emergencyContactController");
// const { protect } = require("../middleware/authMiddleware");

// // Add emergency contact
// router.post("/", protect, addContact);

// // Get all contacts
// router.get("/", protect, getContacts);

// // Update contact
// router.put("/:id", protect, updateContact);

// // Delete contact
// router.delete("/:id", protect, deleteContact);

// module.exports = router;

const express = require("express");
const router = express.Router();
const {
  addContact, getContacts, updateContact, deleteContact
} = require("../controllers/emergencyContactController");
const { protect } = require("../middleware/authMiddleware");
const validate = require("../middleware/validate");
const { contactValidator } = require("../middleware/validators");

router.post("/", protect, contactValidator, validate, addContact);
router.get("/", protect, getContacts);
router.put("/:id", protect, contactValidator, validate, updateContact);
router.delete("/:id", protect, deleteContact);

module.exports = router;