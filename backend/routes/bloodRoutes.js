const router = require("express").Router();
const auth = require("../middleware/auth");
const { requestBlood } = require("../controllers/bloodController");

router.post("/request", auth, requestBlood);

module.exports = router;