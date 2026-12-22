
import "dotenv/config";
import mongoose from "mongoose";
import User from "./models/User.js";

const resetAdminPassword = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const admin = await User.findOne({
      email: "admin@gmail.com",
    }).select("+password");

    if (!admin) {
      console.log("Admin account not found.");
      return;
    }

    admin.password = "Admin@123";
    admin.role = "admin";
    admin.isActive = true;

    await admin.save();

    console.log("Admin password reset successfully!");
    console.log("Email: admin@gmail.com");
    console.log("Password: Admin@123");
  } catch (error) {
    console.error("Error:", error.message);
  } finally {
    await mongoose.disconnect();
  }
};

resetAdminPassword();
