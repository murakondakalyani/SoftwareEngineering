const express = require("express");
const router = express.Router();

const donorController = require("../controllers/donorController");
const isAdmin = require("../middleware/adminMiddleware");

router.post("/", donorController.createDonor);
router.get("/all", isAdmin, donorController.getAllDonors);

module.exports = router;