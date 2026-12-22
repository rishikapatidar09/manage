
import express from "express";

import {
  getFoodMenu,
  addFoodMenu,
  updateFoodMenu,
  deleteFoodMenu
} from "../controllers/foodMenuController.js";

const router = express.Router();

router.get("/", getFoodMenu);
router.post("/", addFoodMenu);
router.put("/:id", updateFoodMenu);
router.delete("/:id", deleteFoodMenu);

export default router;
