const mongoose = require("mongoose");
const dotenv = require("dotenv");
const User = require("./models/User");

dotenv.config();

mongoose.connect(process.env.MONGO_URI).then(async () => {
  const exists = await User.findOne({ email: "admin@demo.com" });

  if (exists) {
    console.log("Admin already exists!");
    process.exit();
  }

  await User.create({
    name: "Admin",
    email: "admin@demo.com",
    password: "Admin@123",
    role: "admin"
  });

  console.log("Admin created successfully!");
  process.exit();
});
