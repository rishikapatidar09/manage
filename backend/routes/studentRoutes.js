
import express from "express";

import {
  getStudentProfile,
  updateStudentProfile,
  getAllStudents,
  getStudentById,
  updateStudentStatus,
  deleteStudent
} from "../controllers/studentController.js";

import {
  protect,
  authorize
} from "../middleware/authMiddleware.js";

const router = express.Router();

// Student routes
router.get("/profile", protect, authorize("student"), getStudentProfile);

router.put("/profile", protect, authorize("student"), updateStudentProfile);

// Admin routes
router.get("/", protect, authorize("admin"), getAllStudents);

router.get("/:id", protect, authorize("admin"), getStudentById);

router.put("/:id/status", protect, authorize("admin"), updateStudentStatus);

router.delete("/:id", protect, authorize("admin"), deleteStudent);

export default router;
