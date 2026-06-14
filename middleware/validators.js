const { body, param } = require("express-validator");

// Auth validators
exports.registerValidator = [
  body("name").notEmpty().withMessage("Name is required"),
  body("email").isEmail().withMessage("Valid email is required"),
  body("password")
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters"),
  body("phone")
    .notEmpty()
    .withMessage("Phone is required")
    .isMobilePhone()
    .withMessage("Valid phone number is required")
];

exports.loginValidator = [
  body("email").isEmail().withMessage("Valid email is required"),
  body("password").notEmpty().withMessage("Password is required")
];

// Alert validators
exports.createAlertValidator = [
  body("lat")
    .notEmpty()
    .withMessage("Latitude is required")
    .isFloat({ min: -90, max: 90 })
    .withMessage("Valid latitude is required"),
  body("lng")
    .notEmpty()
    .withMessage("Longitude is required")
    .isFloat({ min: -180, max: 180 })
    .withMessage("Valid longitude is required")
];

// Contact validators
exports.contactValidator = [
  body("name").notEmpty().withMessage("Name is required"),
  body("phone")
    .notEmpty()
    .withMessage("Phone is required")
    .isMobilePhone()
    .withMessage("Valid phone number is required"),
  body("relationship").notEmpty().withMessage("Relationship is required")
];

// Safe zone validators
exports.safeZoneValidator = [
  body("name").notEmpty().withMessage("Name is required"),
  body("type")
    .notEmpty()
    .withMessage("Type is required")
    .isIn(["police", "hospital", "shelter", "other"])
    .withMessage("Type must be police, hospital, shelter or other"),
  body("lat")
    .notEmpty()
    .withMessage("Latitude is required")
    .isFloat({ min: -90, max: 90 })
    .withMessage("Valid latitude is required"),
  body("lng")
    .notEmpty()
    .withMessage("Longitude is required")
    .isFloat({ min: -180, max: 180 })
    .withMessage("Valid longitude is required")
];

// Volunteer location validator
exports.locationValidator = [
  body("lat")
    .notEmpty()
    .withMessage("Latitude is required")
    .isFloat({ min: -90, max: 90 })
    .withMessage("Valid latitude is required"),
  body("lng")
    .notEmpty()
    .withMessage("Longitude is required")
    .isFloat({ min: -180, max: 180 })
    .withMessage("Valid longitude is required")
];                                                                                                                                      