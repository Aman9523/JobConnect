
require("dotenv").config();

const dns = require("node:dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const mongoose = require("mongoose");
const User = require("../models/User");

const createAdmin = async () => {
  try {
    if (!process.env.ADMIN_PASSWORD) {
      throw new Error("ADMIN_PASSWORD environment variable is missing.");
    }

    await mongoose.connect(process.env.MONGO_URI);

    const email = "admin@jobconnect.com";

    const existingAdmin = await User.findOne({ email });

    if (existingAdmin) {
      console.log("An account with this admin email already exists.");
      return;
    }

    await User.create({
      name: "JobConnect Admin",
      email,
      password: process.env.ADMIN_PASSWORD,
      role: "admin",
    });

    console.log("Admin account created successfully!");
    console.log("Email:", email);
  } catch (error) {
    console.error("Admin creation failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

createAdmin();
