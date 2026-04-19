const express = require("express");
const router = express.Router();

const authController = require("../controllers/authController");
const isAdmin = require("../middleware/adminMiddleware");

router.post("/register", authController.register);
router.post("/login", authController.login);

router.get("/users", isAdmin, authController.getAllUsers);

module.exports = router;