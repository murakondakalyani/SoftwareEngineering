const EmergencyRequest = require("../models/EmergencyRequest");

exports.handleMedical = async (req, res) => {
  try {
    const { condition, location } = req.body;

    const request = await EmergencyRequest.create({
      type: "Medical",
      details: condition,
      location
    });

    res.json({
      message: "🏥 Medical emergency request submitted successfully!",
      request
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
