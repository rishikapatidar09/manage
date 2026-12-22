
import asyncHandler from "express-async-handler";
import Payment from "../models/Payment.js";
import Fee from "../models/Fee.js";
import Student from "../models/Student.js";

export const getMyPayments = asyncHandler(async (req, res) => {
  const student = await Student.findOne({ user: req.user._id });

  if (!student) {
    res.status(404);
    throw new Error("Student not found");
  }

  const payments = await Payment.find({
    student: student._id
  })
    .populate("fee", "title month amount")
    .sort({ receivedAt: -1 });

  res.json(payments);
});



export const getAllPayments = asyncHandler(async (req, res) => {
  const payments = await Payment.find()
    .populate({
      path: "student",
      populate: {
        path: "user",
        select: "name email"
      }
    })
    .populate({
      path: "fee",
      select: "title month amount status"
    })
    .sort({ createdAt: -1 });

  res.status(200).json(payments);
});
// Admin records a verified payment
export const addPayment = asyncHandler(async (req, res) => {
  const { student, fee, amount, method, transactionRef } = req.body;

  if (!student || !fee || !amount || amount <= 0) {
    res.status(400);
    throw new Error("Valid student, fee and amount are required");
  }

  const feeRecord = await Fee.findById(fee);

  if (!feeRecord) {
    res.status(404);
    throw new Error("Fee not found");
  }

  if (feeRecord.student.toString() !== student) {
    res.status(400);
    throw new Error("Fee does not belong to this student");
  }

  const studentExists = await Student.findById(student);

  if (!studentExists) {
    res.status(404);
    throw new Error("Student not found");
  }

  const previousPayments = await Payment.aggregate([
    { $match: { fee: feeRecord._id } },
    { $group: { _id: null, total: { $sum: "$amount" } } }
  ]);

  const alreadyPaid = previousPayments[0]?.total || 0;
  const remaining = feeRecord.amount - alreadyPaid;

  if (amount > remaining) {
    res.status(400);
    throw new Error("Payment exceeds remaining fee amount");
  }

  const payment = await Payment.create({
    student,
    fee,
    amount,
    method,
    transactionRef,
    recordedBy: req.user._id
  });

  const totalPaid = alreadyPaid + amount;

  feeRecord.status =
    totalPaid >= feeRecord.amount ? "paid" : "partial";

  await feeRecord.save();

  res.status(201).json({
    message: "Payment recorded successfully",
    payment,
    remainingAmount: feeRecord.amount - totalPaid
  });
});
