const Donor = require("../models/Donor");

// CREATE DONOR
exports.createDonor = async (req, res) => {
  const donor = new Donor(req.body);
  await donor.save();
  res.json({ msg: "Donor added" });
};

// ADMIN: GET DONORS
exports.getAllDonors = async (req, res) => {
  const donors = await Donor.find();
  res.json(donors);
};