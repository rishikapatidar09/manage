
import asyncHandler from "express-async-handler";
import Leave from "../models/Leave.js";
import Student from "../models/Student.js";

export const addLeave = asyncHandler(async (req, res) => {
  const { fromDate, toDate, reason, destination } = req.body;

  if (!fromDate || !toDate || !reason) {
    res.status(400);
    throw new Error("All required fields must be filled");
  }

  const start = new Date(fromDate);
  const end = new Date(toDate);

  if (
    Number.isNaN(start.getTime()) ||
    Number.isNaN(end.getTime()) ||
    end < start
  ) {
    res.status(400);
    throw new Error("Invalid leave dates");
  }

  const student = await Student.findOne({
    user: req.user._id
  });

  if (!student) {
    res.status(404);
    throw new Error("Student not found");
  }

  const leave = await Leave.create({
    student: student._id,
    fromDate: start,
    toDate: end,
    reason,
    destination
  });

  res.status(201).json({
    message: "Leave request submitted",
    leave
  });
});

export const getMyLeaves = asyncHandler(async (req, res) => {
  const student = await Student.findOne({
    user: req.user._id
  });

  if (!student) {
    res.status(404);
    throw new Error("Student not found");
  }

  const leaves = await Leave.find({
    student: student._id
  }).sort({ createdAt: -1 });

  res.json(leaves);
});


export const getAllLeaves = asyncHandler(async (req, res) => {
  const leaves = await Leave.find()
    .populate({
      path: "student",
      select: "user",
      populate: {
        path: "user",
        select: "name email"
      }
    })
    .sort({ createdAt: -1 });

  res.status(200).json(leaves);
});

export const updateLeave = asyncHandler(async (req, res) => {
  const { status, adminNote } = req.body;

  if (!["Approved", "Rejected"].includes(status)) {
    res.status(400);
    throw new Error("Status must be Approved or Rejected");
  }

  const leave = await Leave.findById(req.params.id);

  if (!leave) {
    res.status(404);
    throw new Error("Leave request not found");
  }

  leave.status = status;

  if (adminNote !== undefined) {
    leave.adminNote = adminNote;
  }

  await leave.save();

  res.json({
    message: "Leave request updated",
    leave
  });
});
