const User = require("../models/User");
const bcrypt = require("bcryptjs");

const ADMIN_EMAIL = "admin@gmail.com";
const ADMIN_PASSWORD = "123456";

// REGISTER
exports.register = async (req, res) => {
  const { name, email, password, role } = req.body;

  const hash = await bcrypt.hash(password, 10);

  const user = new User({ name, email, password: hash, role });
  await user.save();

  res.json({ msg: "Registered" });
};

// LOGIN
exports.login = async (req, res) => {
  const { email, password, role } = req.body;

  // ADMIN
  if (role === "admin") {
    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      return res.json({ role: "admin" });
    } else {
      return res.status(401).json({ msg: "Invalid admin" });
    }
  }

  const user = await User.findOne({ email, role });
  if (!user) return res.status(404).json({ msg: "User not found" });

  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.status(401).json({ msg: "Wrong password" });

  console.log(email, password, role);
  
  res.json({ role: user.role });
};

// ADMIN: GET USERS
exports.getAllUsers = async (req, res) => {
  const users = await User.find().select("-password");
  res.json(users);
};