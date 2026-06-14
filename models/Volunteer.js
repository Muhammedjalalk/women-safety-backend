const mongoose = require("mongoose");

const volunteerSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    isVerified: {
      type: Boolean,
      default: false
    },
    location: {
      lat: { type: Number, default: null },
      lng: { type: Number, default: null },
      address: { type: String, default: "" }
    },
    status: {
      type: String,
      enum: ["available", "busy", "offline"],
      default: "available"
    },
    responseHistory: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Alert"
      }
    ]
  },
  { timestamps: true }
);

module.exports = mongoose.model("Volunteer", volunteerSchema);