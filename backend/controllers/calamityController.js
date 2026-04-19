const EmergencyRequest = require("../models/EmergencyRequest");

exports.handleCalamity = async (req, res) => {
  try {
    const { disasterType, location } = req.body;

    const request = await EmergencyRequest.create({
      type: "Calamity",
      details: disasterType,
      location
    });

    res.json({
      message: "🌊 Natural calamity alert created successfully!",
      request
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
