
import asyncHandler from "express-async-handler";

import User from "../models/User.js";
import Student from "../models/Student.js";
import Room from "../models/Room.js";
import Fee from "../models/Fee.js";
import Payment from "../models/Payment.js";
import Complaint from "../models/Complaint.js";
import Leave from "../models/Leave.js";
import Attendance from "../models/Attendance.js";
import FoodMenu from "../models/FoodMenu.js";
import Notice from "../models/Notice.js";

// ADMIN DASHBOARD
export const getDashboard = asyncHandler(async (req, res) => {

  const [
    totalStudents,
    pendingStudents,
    totalRooms,
    availableRooms,
    totalComplaints,
    pendingComplaints,
    pendingLeaves,
    totalPayments,
    feeSummary
  ] = await Promise.all([

    Student.countDocuments({ status: "active" }),

    Student.countDocuments({ status: "pending" }),

    Room.countDocuments(),

    Room.countDocuments({ status: "available" }),

    Complaint.countDocuments(),

    Complaint.countDocuments({ status: "Pending" }),

    Leave.countDocuments({ status: "Pending" }),

    Payment.aggregate([
      {
        $group: {
          _id: null,
          total: { $sum: "$amount" }
        }
      }
    ]),

    Fee.aggregate([
      {
        $group: {
          _id: "$status",
          total: { $sum: "$amount" }
        }
      }
    ])

  ]);

  res.json({
    totalStudents,
    pendingStudents,
    totalRooms,
    availableRooms,
    totalComplaints,
    pendingComplaints,
    pendingLeaves,
    totalPayments: totalPayments[0]?.total || 0,
    feeSummary
  });

});

// FOOD MENU

export const getFoodMenu = asyncHandler(async (req, res) => {
  const menu = await FoodMenu.find().sort({ day: 1 });
  res.json(menu);
});

export const addFoodMenu = asyncHandler(async (req, res) => {
  const { day, breakfast, lunch, dinner, notes } = req.body;

  const menu = await FoodMenu.create({
    day,
    breakfast,
    lunch,
    dinner,
    notes
  });

  res.status(201).json({
    message: "Food menu added",
    menu
  });
});

export const updateFoodMenu = asyncHandler(async (req, res) => {
  const menu = await FoodMenu.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true, runValidators: true }
  );

  if (!menu) {
    res.status(404);
    throw new Error("Food menu not found");
  }

  res.json(menu);
});

export const deleteFoodMenu = asyncHandler(async (req, res) => {
  const menu = await FoodMenu.findById(req.params.id);

  if (!menu) {
    res.status(404);
    throw new Error("Food menu not found");
  }

  await menu.deleteOne();

  res.json({
    message: "Food menu deleted"
  });
});

// NOTICES

export const getNotices = asyncHandler(async (req, res) => {
  const notices = await Notice.find({
    $or: [
      { expiresAt: null },
      { expiresAt: { $exists: false } },
      { expiresAt: { $gte: new Date() } }
    ]
  }).sort({ publishedAt: -1 });

  res.json(notices);
});

export const addNotice = asyncHandler(async (req, res) => {
  const { title, message, audience, expiresAt } = req.body;

  if (!title || !message) {
    res.status(400);
    throw new Error("Title and message are required");
  }

  const notice = await Notice.create({
    title,
    message,
    audience: audience || "students",
    expiresAt
  });

  res.status(201).json({
    message: "Notice published successfully",
    notice
  });
});

export const updateNotice = asyncHandler(async (req, res) => {
  const notice = await Notice.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true, runValidators: true }
  );

  if (!notice) {
    res.status(404);
    throw new Error("Notice not found");
  }

  res.json(notice);
});

export const deleteNotice = asyncHandler(async (req, res) => {
  const notice = await Notice.findById(req.params.id);

  if (!notice) {
    res.status(404);
    throw new Error("Notice not found");
  }

  await notice.deleteOne();

  res.json({
    message: "Notice deleted successfully"
  });

  
});


// GET ALL STUDENTS
export const getAllStudents = asyncHandler(async (req, res) => {
  const students = await Student.find()
    .populate("user", "name email")
    .sort({ createdAt: -1 });

  const formattedStudents = students.map((student) => ({
    _id: student._id,
    name: student.user?.name || "N/A",
    email: student.user?.email || "N/A",
    phone: student.phone,
    guardianName: student.guardianName,
    guardianPhone: student.guardianPhone,
    address: student.address,
    course: student.course || "N/A",
    courseYear: student.courseYear || "N/A",
    joiningDate: student.joiningDate,
    room: student.room,
    status: student.status,
    createdAt: student.createdAt
  }));

  res.status(200).json({
    success: true,
    count: formattedStudents.length,
    students: formattedStudents
  });
});


// DELETE STUDENT
export const deleteStudent = asyncHandler(async (req, res) => {
  const student = await Student.findById(req.params.id);

  if (!student) {
    res.status(404);
    throw new Error("Student not found");
  }

  await student.deleteOne();

  res.status(200).json({
    success: true,
    message: "Student record deleted successfully"
  });
});
// GET STUDENT APPLICATIONS
export const getApplications = asyncHandler(async (req, res) => {
  const applications = await Student.find({ status: "pending" })
    .populate("user", "name email")
    .sort({ createdAt: -1 });

  const formattedApplications = applications.map((student) => ({
    _id: student._id,
    name: student.user?.name || "N/A",
    email: student.user?.email || "N/A",
    phone: student.phone,
    guardianName: student.guardianName,
    guardianPhone: student.guardianPhone,
    address: student.address,
    course: student.course || "N/A",
    courseYear: student.courseYear || "N/A",
    status: student.status,
    joiningDate: student.joiningDate,
    createdAt: student.createdAt
  }));

  res.status(200).json({
    success: true,
    count: formattedApplications.length,
    applications: formattedApplications
  });
});


 // APPROVE / REJECT STUDENT APPLICATION
export const updateApplicationStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;

  if (!["active", "rejected"].includes(status)) {
    res.status(400);
    throw new Error("Status must be active or rejected");
  }

  const student = await Student.findByIdAndUpdate(
    req.params.id,
    { status },
    {
      new: true,
      runValidators: true
    }
  );

  if (!student) {
    res.status(404);
    throw new Error("Student application not found");
  }

  res.status(200).json({
    success: true,
    message:
      status === "active"
        ? "Student application approved successfully"
        : "Student application rejected successfully",
    student
  });
});



// ===============================
// GET ALL ROOMS
// ===============================
export const getAllRooms = asyncHandler(async (req, res) => {
  const rooms = await Room.find().sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    count: rooms.length,
    rooms
  });
});


// ===============================
// ADD NEW ROOM
// ===============================
export const addRoom = asyncHandler(async (req, res) => {
  const {
    roomNumber,
    roomType,
    capacity,
    floor,
    monthlyRent,
    facilities,
    status
  } = req.body;

  if (
    !roomNumber ||
    !roomType ||
    !capacity ||
    !floor ||
    monthlyRent === undefined
  ) {
    res.status(400);
    throw new Error("Please provide all required room details");
  }

  const existingRoom = await Room.findOne({
    roomNumber: roomNumber.trim()
  });

  if (existingRoom) {
    res.status(400);
    throw new Error("Room number already exists");
  }

  const room = await Room.create({
    roomNumber: roomNumber.trim(),
    roomType,
    capacity: Number(capacity),
    floor,
    monthlyRent: Number(monthlyRent),
    facilities: Array.isArray(facilities) ? facilities : [],
    status: status || "available"
  });

  res.status(201).json({
    success: true,
    message: "Room added successfully",
    room
  });
});


// ===============================
// UPDATE ROOM
// ===============================
export const updateRoom = asyncHandler(async (req, res) => {
  const {
    roomNumber,
    roomType,
    capacity,
    floor,
    monthlyRent,
    facilities,
    status
  } = req.body;

  const room = await Room.findById(req.params.id);

  if (!room) {
    res.status(404);
    throw new Error("Room not found");
  }

  if (roomNumber !== undefined) {
    room.roomNumber = roomNumber.trim();
  }

  if (roomType !== undefined) {
    room.roomType = roomType;
  }

  if (capacity !== undefined) {
    room.capacity = Number(capacity);
  }

  if (floor !== undefined) {
    room.floor = floor;
  }

  if (monthlyRent !== undefined) {
    room.monthlyRent = Number(monthlyRent);
  }

  if (facilities !== undefined) {
    room.facilities = Array.isArray(facilities) ? facilities : [];
  }

  if (status !== undefined) {
    room.status = status;
  }

  await room.save();

  res.status(200).json({
    success: true,
    message: "Room updated successfully",
    room
  });
});


// ===============================
// DELETE ROOM
// ===============================
export const deleteRoom = asyncHandler(async (req, res) => {
  const room = await Room.findById(req.params.id);

  if (!room) {
    res.status(404);
    throw new Error("Room not found");
  }

  const assignedStudents = await Student.countDocuments({
    room: room._id
  });

  if (assignedStudents > 0) {
    res.status(400);
    throw new Error(
      "This room is assigned to students. Reallocate them before deleting."
    );
  }

  await room.deleteOne();

  res.status(200).json({
    success: true,
    message: "Room deleted successfully"
  });
});
