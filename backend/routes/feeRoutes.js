
import express from "express";

import {
  getMyFees,
  getAllFees,
  addFee,
  updateFee,
  deleteFee
} from "../controllers/feeController.js";

import {
  protect,
  authorize
} from "../middleware/authMiddleware.js";

const router = express.Router();

// Student routes
router.get("/my", protect, authorize("student"), getMyFees);

// Admin routes
router.get("/", protect, authorize("admin"), getAllFees);
router.post("/", protect, authorize("admin"), addFee);
router.put("/:id", protect, authorize("admin"), updateFee);
router.delete("/:id", protect, authorize("admin"), deleteFee);

export default router;
