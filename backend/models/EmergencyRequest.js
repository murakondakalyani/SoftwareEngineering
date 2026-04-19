const mongoose = require("mongoose");

const requestSchema = new mongoose.Schema({
  type: {
    type: String,
    enum: ["blood", "medical", "calamity"],
    required: true
  },
  bloodGroup: String,
  location: String,
  hospital: String,
  description: String,

  status: {
    type: String,
    enum: ["pending", "approved", "completed"],
    default: "pending"
  },

  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("EmergencyRequest", requestSchema);