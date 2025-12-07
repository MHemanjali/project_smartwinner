const express = require("express");
const User = require("../models/User");
const router = express.Router();

// 📌 Fetch all users (this is the one frontend uses)
router.get("/", async (req, res) => {
  const users = await User.find().select("-password"); // hides password
  res.json(users);
});

// 📌 Create user (optional API)
router.post("/", async (req, res) => {
  const user = await User.create(req.body);
  res.json(user);
});

// 📌 Delete user
router.delete("/:id", async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ message: "User deleted" });
});

module.exports = router;
