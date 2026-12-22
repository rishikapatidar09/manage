
import asyncHandler from "express-async-handler";
import Room from "../models/Room.js";
import Student from "../models/Student.js";

// Helper: Update room availability
const updateRoomStatus = async (roomId) => {
  const room = await Room.findById(roomId);

  if (!room || room.status === "maintenance") {
    return;
  }

  const occupied = await Student.countDocuments({
    room: room._id,
    status: "active"
  });

  room.status =
    occupied >= room.capacity ? "full" : "available";

  await room.save();
};

// Get all rooms
export const getRooms = asyncHandler(async (req, res) => {
  const rooms = await Room.find().sort({ roomNumber: 1 });

  res.json(rooms);
});

// Add Room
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
    !monthlyRent
  ) {
    res.status(400);
    throw new Error("Please provide all required room details");
  }

  const room = await Room.create({
    roomNumber,
    roomType,
    capacity,
    floor,
    monthlyRent,
    facilities,
    status
  });

  res.status(201).json({
    success: true,
    message: "Room added successfully",
    room
  });
});
// Update Room
export const updateRoom = asyncHandler(async (req, res) => {
  const room = await Room.findById(req.params.id);

  if (!room) {
    res.status(404);
    throw new Error("Room not found");
  }

  const { capacity, floor, monthlyRent, roomNumber, roomType, facilities, status } = req.body;

  if (capacity !== undefined) {
    const occupied = await Student.countDocuments({
      room: room._id,
      status: "active"
    });

    if (Number(capacity) < occupied) {
      res.status(400);
      throw new Error("Capacity cannot be less than occupied students");
    }
  }

  if (roomNumber !== undefined) room.roomNumber = roomNumber;
  if (roomType !== undefined) room.roomType = roomType;
  if (capacity !== undefined) room.capacity = capacity;
  if (floor !== undefined) room.floor = floor;
if (monthlyRent !== undefined) {
  if (
    monthlyRent === "" ||
    !Number.isFinite(Number(monthlyRent)) ||
    Number(monthlyRent) < 0
  ) {
    res.status(400);
    throw new Error("Please enter a valid monthly rent");
  }

  room.monthlyRent = Number(monthlyRent);
}
  if (facilities !== undefined) room.facilities = facilities;

  if (status === "maintenance") {
    const occupied = await Student.countDocuments({
      room: room._id,
      status: "active"
    });

    if (occupied > 0) {
      res.status(400);
      throw new Error("Cannot put an occupied room under maintenance");
    }

    room.status = "maintenance";
  } else if (status !== undefined && status !== "full") {
    room.status = status;
  }

  await room.save();

  await updateRoomStatus(room._id);

  res.json({
    success: true,
    message: "Room updated successfully",
    room: await Room.findById(room._id)
  });
});

// Delete Room
export const deleteRoom = asyncHandler(async (req, res) => {
  const room = await Room.findById(req.params.id);

  if (!room) {
    res.status(404);
    throw new Error("Room not found");
  }

  const occupied = await Student.exists({
    room: room._id,
    status: "active"
  });

  if (occupied) {
    res.status(400);
    throw new Error("Cannot delete an occupied room");
  }

  await room.deleteOne();

  res.json({
    success: true,
    message: "Room deleted successfully"
  });
});

// Allocate Room
export const allocateRoom = asyncHandler(async (req, res) => {
  const { studentId, roomId } = req.body;

  if (!studentId || !roomId) {
    res.status(400);
    throw new Error("Student ID and Room ID are required");
  }

  const student = await Student.findById(studentId);
  const room = await Room.findById(roomId);

  if (!student || student.status !== "active") {
    res.status(404);
    throw new Error("Approved student not found");
  }

  if (!room || room.status === "maintenance") {
    res.status(404);
    throw new Error("Room not available");
  }

  // Save previous room before changing allocation
  const previousRoomId = student.room
    ? student.room.toString()
    : null;

  // Check if student is already in this room
  if (previousRoomId === room._id.toString()) {
    res.status(400);
    throw new Error("Student is already allocated to this room");
  }

  // Check room capacity
  const occupied = await Student.countDocuments({
    room: room._id,
    status: "active"
  });

  if (occupied >= room.capacity) {
    res.status(400);
    throw new Error("Room capacity is full");
  }

  // Allocate new room
  student.room = room._id;
  await student.save();

  // Update new room status
  await updateRoomStatus(room._id);

  // Update previous room status
  if (previousRoomId) {
    await updateRoomStatus(previousRoomId);
  }

  res.json({
    success: true,
    message: "Room allocated successfully",
    student: await Student.findById(student._id).populate("room")
  });
});

// Remove Room Allocation
export const removeRoomAllocation = asyncHandler(async (req, res) => {
  const student = await Student.findById(req.params.studentId);

  if (!student) {
    res.status(404);
    throw new Error("Student not found");
  }

  const oldRoomId = student.room;

  if (!oldRoomId) {
    res.status(400);
    throw new Error("Student has no room allocation");
  }

  student.room = null;
  await student.save();

  await updateRoomStatus(oldRoomId);

  res.json({
    success: true,
    message: "Room allocation removed successfully",
    student
  });
});
