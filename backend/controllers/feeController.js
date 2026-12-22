
import asyncHandler from "express-async-handler";
import mongoose from "mongoose";
import Fee from "../models/Fee.js";
import Student from "../models/Student.js";

// @desc    Get logged-in student's fees
// @route   GET /api/fees/my
// @access  Student
export const getMyFees = asyncHandler(async (req, res) => {
  const student = await Student.findOne({
    user: req.user._id
  });

  if (!student) {
    res.status(404);
    throw new Error("Student not found");
  }

  const fees = await Fee.find({
    student: student._id
  }).sort({ createdAt: -1 });

  res.status(200).json(fees);
});


// @desc    Get all fees
// @route   GET /api/fees
// @access  Admin
export const getAllFees = asyncHandler(async (req, res) => {
  const fees = await Fee.find()
    .populate({
      path: "student",
      populate: {
        path: "user",
        select: "name email"
      }
    })
    .sort({ createdAt: -1 });

  res.status(200).json(fees);
});


// @desc    Add new fee
// @route   POST /api/fees
// @access  Admin
export const addFee = asyncHandler(async (req, res) => {
  const { student, title, amount, month, dueDate } = req.body;

  if (!student || !mongoose.isValidObjectId(student)) {
    res.status(400);
    throw new Error("Valid student ID is required");
  }

  if (!title || !title.trim()) {
    res.status(400);
    throw new Error("Fee title is required");
  }

  const feeAmount = Number(amount);

  if (amount == null || !Number.isFinite(feeAmount) || feeAmount <= 0) {
    res.status(400);
    throw new Error("Amount must be greater than zero");
  }

  const studentExists = await Student.findById(student);

  if (!studentExists) {
    res.status(404);
    throw new Error("Student not found");
  }

  const fee = await Fee.create({
    student,
    title: title.trim(),
    amount: feeAmount,
    month,
    dueDate
  });

  res.status(201).json({
    message: "Fee created successfully",
    fee
  });
});


// @desc    Update fee
// @route   PUT /api/fees/:id
// @access  Admin
export const updateFee = asyncHandler(async (req, res) => {
  const { id } = req.params;

  if (!mongoose.isValidObjectId(id)) {
    res.status(400);
    throw new Error("Invalid fee ID");
  }

  const fee = await Fee.findById(id);

  if (!fee) {
    res.status(404);
    throw new Error("Fee not found");
  }

  const { title, amount, month, dueDate, status } = req.body;

  if (status !== undefined) {
    res.status(400);
    throw new Error("Use payment records to update fee status");
  }

  if (title !== undefined) {
    if (typeof title !== "string" || !title.trim()) {
      res.status(400);
      throw new Error("Valid fee title is required");
    }
    fee.title = title.trim();
  }

  if (amount !== undefined) {
    const feeAmount = Number(amount);

    if (!Number.isFinite(feeAmount) || feeAmount <= 0) {
      res.status(400);
      throw new Error("Amount must be greater than zero");
    }

    fee.amount = feeAmount;
  }

  if (month !== undefined) fee.month = month;
  if (dueDate !== undefined) fee.dueDate = dueDate;

  await fee.save();

  res.status(200).json({
    message: "Fee updated successfully",
    fee
  });
});


// @desc    Delete fee
// @route   DELETE /api/fees/:id
// @access  Admin
export const deleteFee = asyncHandler(async (req, res) => {
  const { id } = req.params;

  if (!mongoose.isValidObjectId(id)) {
    res.status(400);
    throw new Error("Invalid fee ID");
  }

  const fee = await Fee.findById(id);

  if (!fee) {
    res.status(404);
    throw new Error("Fee not found");
  }

  await fee.deleteOne();

  res.status(200).json({
    message: "Fee deleted successfully"
  });
});
