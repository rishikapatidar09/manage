import express from "express";

import {
  getMyPayments,
  getAllPayments,
  addPayment
} from "../controllers/paymentController.js";

import {
  protect,
  authorize
} from "../middleware/authMiddleware.js";

const router = express.Router();

// Student: Get own payment history
router.get(
  "/my",
  protect,
  authorize("student"),
  getMyPayments
);

// Admin: Get all payment records
router.get(
  "/",
  protect,
  authorize("admin"),
  getAllPayments
);

// Admin: Record a new payment
router.post(
  "/",
  protect,
  authorize("admin"),
  addPayment
);

export default router;