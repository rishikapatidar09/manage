
import express from "express";

import {
  getMyComplaints,
  addComplaint,
  getAllComplaints,
  updateComplaint
} from "../controllers/complaintController.js";

import {
  protect,
  authorize
} from "../middleware/authMiddleware.js";

const router = express.Router();

// Student routes
router.get("/my", protect, getMyComplaints);
router.post("/", protect, addComplaint);

// Admin routes
router.get(
  "/",
  protect,
  authorize("admin"),
  getAllComplaints
);

// Update complaint status
router.patch(
  "/:id/status",
  protect,
  authorize("admin"),
  updateComplaint
);

export default router;
