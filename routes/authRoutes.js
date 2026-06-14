// const express = require("express");
// const router = express.Router();

// const {
//   registerUser,
//   loginUser
// } = require("../controllers/authController");

// // Register User
// router.post("/register", registerUser);

// // Login User
// router.post("/login", loginUser);

// module.exports = router;

const express = require("express");
const router = express.Router();
const { registerUser, loginUser } = require("../controllers/authController");
const { protect } = require("../middleware/authMiddleware");
const validate = require("../middleware/validate");
const { registerValidator, loginValidator } = require("../middleware/validators");

router.post("/register", registerValidator, validate, registerUser);
router.post("/login", loginValidator, validate, loginUser);

module.exports = router;