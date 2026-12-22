
import asyncHandler from "express-async-handler";
import Student from "../models/Student.js";
import User from "../models/User.js";

// Get logged-in student's profile
export const getStudentProfile = asyncHandler(async (req, res) => {
  const student = await Student.findOne({
    user: req.user._id
  })
    .populate("user", "name email")
    .populate("room");

  if (!student) {
    res.status(404);
    throw new Error("Student not found");
  }

  res.json(student);
});

// Update student profile
export const updateStudentProfile = asyncHandler(async (req, res) => {
  const student = await Student.findOne({
    user: req.user._id
  });

  if (!student) {
    res.status(404);
    throw new Error("Student not found");
  }

  const allowedFields = [
    "phone",
    "guardianName",
    "guardianPhone",
    "address",
    "course",
    "courseYear"
  ];

  allowedFields.forEach((field) => {
    if (req.body[field] !== undefined) {
      student[field] = req.body[field];
    }
  });

  await student.save();

  res.json({
    message: "Profile updated successfully",
    student
  });
});

// Admin: Get all students
export const getAllStudents = asyncHandler(async (req, res) => {
  const students = await Student.find()
    .populate("user", "name email")
    .populate("room", "roomNumber roomType");

  res.json(students);
});

// Admin: Get student by ID
export const getStudentById = asyncHandler(async (req, res) => {
  const student = await Student.findById(req.params.id)
    .populate("user", "name email")
    .populate("room");

  if (!student) {
    res.status(404);
    throw new Error("Student not found");
  }

  res.json(student);
});

// Admin: Update student status
export const updateStudentStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;

  if (!["pending", "active", "rejected"].includes(status)) {
    res.status(400);
    throw new Error("Invalid student status");
  }

  const student = await Student.findById(req.params.id);

  if (!student) {
    res.status(404);
    throw new Error("Student not found");
  }

  student.status = status;
  await student.save();

  res.json({
    message: "Student status updated",
    student
  });
});

// Admin: Delete student
export const deleteStudent = asyncHandler(async (req, res) => {
  const student = await Student.findById(req.params.id);

  if (!student) {
    res.status(404);
    throw new Error("Student not found");
  }

  await User.findByIdAndDelete(student.user);
  await student.deleteOne();

  res.json({
    message: "Student deleted successfully"
  });
});
