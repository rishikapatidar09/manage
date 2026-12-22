
import dotenv from "dotenv";
import mongoose from "mongoose";
import User from "../models/User.js";

dotenv.config();

const createAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const email = process.env.ADMIN_EMAIL.toLowerCase();

    let admin = await User.findOne({ email });

    if (admin) {
      console.log("Admin account already exists");
    } else {
      admin = await User.create({
        name: process.env.ADMIN_NAME,
        email,
        password: process.env.ADMIN_PASSWORD,
        role: "admin",
        isActive: true
      });

      console.log("Admin created successfully");
      console.log("Email:", admin.email);
    }

  } catch (error) {
    console.error("Admin creation error:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

createAdmin();
