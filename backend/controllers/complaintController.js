
import asyncHandler from "express-async-handler";
import Complaint from "../models/Complaint.js";
import Student from "../models/Student.js";

export const addComplaint = asyncHandler(async (req, res) => {
  const { title, description, category } = req.body;

  if (!title || !description) {
    res.status(400);
    throw new Error("Title and description are required");
  }

  const student = await Student.findOne({
    user: req.user._id
  });

  if (!student) {
    res.status(404);
    throw new Error("Student not found");
  }

  const complaint = await Complaint.create({
    student: student._id,
    title,
    description,
    category
  });

  res.status(201).json({
    message: "Complaint submitted successfully",
    complaint
  });
});

export const getMyComplaints = asyncHandler(async (req, res) => {
  const student = await Student.findOne({
    user: req.user._id
  });

  if (!student) {
    res.status(404);
    throw new Error("Student not found");
  }

  const complaints = await Complaint.find({
    student: student._id
  }).sort({ createdAt: -1 });

  res.json(complaints);
});

export const getAllComplaints = asyncHandler(async (req, res) => {
  const complaints = await Complaint.find()
    .populate({
      path: "student",
      populate: { path: "user", select: "name email" }
    })
    .sort({ createdAt: -1 });

  res.json(complaints);
});

export const updateComplaint = asyncHandler(async (req, res) => {
  const { status, adminNote } = req.body;

  const complaint = await Complaint.findById(req.params.id);

  if (!complaint) {
    res.status(404);
    throw new Error("Complaint not found");
  }

  if (status !== undefined) {
    if (!["Pending", "In Progress", "Resolved"].includes(status)) {
      res.status(400);
      throw new Error("Invalid complaint status");
    }

    complaint.status = status;
  }

  if (adminNote !== undefined) {
    complaint.adminNote = adminNote;
  }

  await complaint.save();

  res.json({
    message: "Complaint updated successfully",
    complaint
  });
});
