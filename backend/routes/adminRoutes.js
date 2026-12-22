
import express from "express";

import {
  getDashboard,
  getFoodMenu,
  addFoodMenu,
  updateFoodMenu,
  deleteFoodMenu,
  getNotices,
  addNotice,
  updateNotice,
  deleteNotice,
  getAllStudents,
  deleteStudent,
  getApplications,
  updateApplicationStatus,

} from "../controllers/adminController.js";

import {
  markAttendance,
  getAllAttendance
} from "../controllers/attendanceController.js";

import {
  getAllPayments,
  addPayment
} from "../controllers/paymentController.js";

import {
  getRooms,
  addRoom,
  updateRoom,
  deleteRoom,
  allocateRoom,
  removeRoomAllocation
} from "../controllers/roomController.js";
import {
  getAllFees,
  addFee,
  deleteFee
} from "../controllers/feeController.js";



import {
  protect,
  authorize
} from "../middleware/authMiddleware.js";

const router = express.Router();

// Admin Authentication
router.use(protect, authorize("admin"));

// Dashboard
router.get("/dashboard", getDashboard);

// Attendance
router.get("/attendance", getAllAttendance);
router.post("/attendance", markAttendance);

// Payments
router.get("/payments", getAllPayments);
router.post("/payments", addPayment);

// Food Menu
router.get("/food-menu", getFoodMenu);
router.post("/food-menu", addFoodMenu);
router.put("/food-menu/:id", updateFoodMenu);
router.delete("/food-menu/:id", deleteFoodMenu);

// Notices
router.get("/notices", getNotices);
router.post("/notices", addNotice);
router.put("/notices/:id", updateNotice);
router.delete("/notices/:id", deleteNotice);

// Students
router.get("/students", getAllStudents);
router.delete("/students/:id", deleteStudent);

// Applications
router.get("/applications", getApplications);
router.put("/applications/:id/status", updateApplicationStatus);
// Rooms
router.get("/rooms", getRooms);
router.post("/rooms", addRoom);
router.put("/rooms/:id", updateRoom);
router.delete("/rooms/:id", deleteRoom);

// Room Allocation
router.post("/room-allocation", allocateRoom);
router.delete("/room-allocation/:studentId", removeRoomAllocation);


router.get(
  "/fees",
  protect,
  authorize("admin"),
  getAllFees
);

router.post(
  "/fees",
  protect,
  authorize("admin"),
  addFee
);

router.delete(
  "/fees/:id",
  protect,
  authorize("admin"),
  deleteFee
);

router.get(
  "/students",
  protect,
  authorize("admin"),
  getAllStudents
);


router.get("/payments", protect, authorize("admin"), getAllPayments);

export default router;
