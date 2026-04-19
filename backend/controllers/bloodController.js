const Donor = require("../models/Donor");
const EmergencyRequest = require("../models/EmergencyRequest");

exports.requestBlood = async (req, res) => {
  try {
    const { bloodGroup, city, hospitalName, hospitalCode } = req.body;

    // 1. Create request
    const request = await EmergencyRequest.create({
      userId: req.user.id,
      bloodGroup,
      city,
      hospitalName,
      hospitalCode
    });

    // 2. Find matching donors
    const donors = await Donor.find({
      bloodGroup,
      location: city,
      available: true
    });

    // 3. Simulate notification
    donors.forEach(d => {
      console.log(`📢 Notify ${d.name} (${d.phone})`);
    });

    res.json({
      message: "Request created",
      request,
      donors
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};