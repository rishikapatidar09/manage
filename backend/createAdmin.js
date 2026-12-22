
import "dotenv/config";
import mongoose from "mongoose";
import User from "./models/User.js";

const createAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const email = "admin@gmail.com";

    const existingAdmin = await User.findOne({ email });

    if (existingAdmin) {
      console.log("This email already exists.");
      console.log("Existing role:", existingAdmin.role);
      console.log("No account was changed.");
      return;
    }

    await User.create({
      name: "Hostel Admin",
      email,
      password: "Admin@123",
      role: "admin",
      isActive: true,
    });

    console.log("Admin account created successfully!");
    console.log("Email: admin@gmail.com");
    console.log("Password: Admin@123");
  } catch (error) {
    console.error("Admin creation failed:", error.message);
  } finally {
    await mongoose.disconnect();
  }
};

createAdmin();
