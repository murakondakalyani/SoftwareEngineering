const router = require("express").Router();
const { handleCalamity } = require("../controllers/calamityController");

router.post("/request", handleCalamity);

module.exports = router;
