
import asyncHandler from "express-async-handler";
import bcrypt from "bcryptjs";

import User from "../models/User.js";
import Student from "../models/Student.js";

import generateToken from "../utils/generateToken.js";

// STUDENT REGISTRATION
export const registerStudent = asyncHandler(
  async (req, res) => {

    const {
      name,
      email,
      password,
      phone,
      guardianName,
      guardianPhone,
      address,
      course,
      courseYear
    } = req.body;

    if (
      !name ||
      !email ||
      !password ||
      !phone ||
      !guardianName ||
      !guardianPhone ||
      !address
    ) {
      res.status(400);
      throw new Error("All required fields must be filled");
    }

    if (password.length < 8) {
      res.status(400);
      throw new Error("Password must contain at least 8 characters");
    }

    const existingUser = await User.findOne({
      email: email.toLowerCase()
    });

    if (existingUser) {
      res.status(400);
      throw new Error("Email already registered");
    }

    const user = await User.create({
      name,
      email,
      password,
      role: "student"
    });

    await Student.create({
      user: user._id,
      phone,
      guardianName,
      guardianPhone,
      address,
      course,
      courseYear,
      status: "pending"
    });

    res.status(201).json({
      success: true,
      message: "Application submitted successfully. Please wait for admin approval."
    });

  }
);

// LOGIN
export const loginUser = asyncHandler(
  async (req, res) => {

    const { email, password } = req.body;

    const user = await User.findOne({
      email: (email || "").toLowerCase()
    }).select("+password");

    if (
      !user ||
      !user.isActive ||
      !(await bcrypt.compare(password || "", user.password))
    ) {
      res.status(401);
      throw new Error("Invalid email or password");
    }

    if (user.role === "student") {

      const student = await Student.findOne({
        user: user._id
      });

      if (!student || student.status !== "active") {
        res.status(403);
        throw new Error(
          "Your application is not approved yet"
        );
      }

    }

    res.json({

      success: true,

      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,

      token: generateToken(user._id)

    });

  }
);

// GET LOGGED IN USER
export const getMe = asyncHandler(
  async (req, res) => {

    const user = await User.findById(req.user._id)
      .select("-password");

    res.json({
      user
    });

  }
);

// CHANGE PASSWORD
export const changePassword = asyncHandler(
  async (req, res) => {

    const { currentPassword, newPassword } = req.body;

    const user = await User.findById(req.user._id)
      .select("+password");

    const isMatch = await bcrypt.compare(
      currentPassword || "",
      user.password
    );

    if (!isMatch) {
      res.status(400);
      throw new Error("Current password is incorrect");
    }

    if (!newPassword || newPassword.length < 8) {
      res.status(400);
      throw new Error("New password must be at least 8 characters");
    }

    user.password = newPassword;

    await user.save();

    res.json({
      success: true,
      message: "Password changed successfully"
    });

  }
);
