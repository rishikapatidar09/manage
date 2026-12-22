
import express from "express";

import {
  addLeave,
  getMyLeaves,
  getAllLeaves,
  updateLeave
} from "../controllers/leaveController.js";

import {
  protect,
  authorize
} from "../middleware/authMiddleware.js";

const router = express.Router();

// Student routes
router.post("/", protect, addLeave);
router.get("/my", protect, getMyLeaves);

// Admin routes
router.get(
  "/",
  protect,
  authorize("admin"),
  getAllLeaves
);

// Update leave status
router.patch(
  "/:id/status",
  protect,
  authorize("admin"),
  updateLeave
);

export default router;
