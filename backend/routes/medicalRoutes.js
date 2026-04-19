const router = require("express").Router();
const { handleMedical } = require("../controllers/medicalController");

router.post("/request", handleMedical);

module.exports = router;
