const Request = require("../models/Request");

// CREATE REQUEST
exports.createRequest = async (req, res) => {
  const r = new Request(req.body);
  await r.save();
  res.json({ msg: "Request sent" });
};

// GET ALL (ADMIN)
exports.getAllRequests = async (req, res) => {
  const data = await Request.find();
  res.json(data);
};

// UPDATE STATUS
exports.updateStatus = async (req, res) => {
  const { id, status } = req.body;

  await Request.findByIdAndUpdate(id, { status });
  res.json({ msg: "Updated" });
};