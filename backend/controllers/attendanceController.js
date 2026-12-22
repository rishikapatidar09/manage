
import asyncHandler from "express-async-handler";
import Attendance from "../models/Attendance.js";
import Student from "../models/Student.js";

export const markAttendance = asyncHandler(async (req, res) => {
  const { studentId, date, status, remarks } = req.body;

  if (!studentId || !date || !status) {
    res.status(400);
    throw new Error("Student, date and status are required");
  }

  if (!["Present", "Absent", "Leave"].includes(status)) {
    res.status(400);
    throw new Error("Invalid attendance status");
  }

  const student = await Student.findById(studentId);

  if (!student) {
    res.status(404);
    throw new Error("Student not found");
  }

  const attendanceDate = new Date(date);

  if (Number.isNaN(attendanceDate.getTime())) {
    res.status(400);
    throw new Error("Invalid date");
  }

  const start = new Date(attendanceDate);
  start.setHours(0, 0, 0, 0);

  const end = new Date(start);
  end.setDate(end.getDate() + 1);

  const attendance = await Attendance.findOneAndUpdate(
    {
      student: studentId,
      date: { $gte: start, $lt: end }
    },
    {
      status,
      mremarks: remarks,
      date: start
    },
    {
      new: true,
      upsert: true,
      runValidators: true,
      setDefaultsOnInsert: true
    }
  );

  res.json({
    message: "Attendance saved successfully",
    attendance
  });
});

export const getMyAttendance = asyncHandler(async (req, res) => {
  const student = await Student.findOne({
    user: req.user._id
  });

  if (!student) {
    res.status(404);
    throw new Error("Student not found");
  }

  const attendance = await Attendance.find({
    student: student._id
  }).sort({ date: -1 });

  res.json(attendance);
});



export const getAllAttendance = asyncHandler(async (req, res) => {
  const attendance = await Attendance.find()
    .populate({
      path: "student",
      populate: {
        path: "user",
        select: "name email"
      }
    })
    .sort({ date: -1 });

  res.status(200).json(attendance);
});
