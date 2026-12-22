
import asyncHandler from "express-async-handler";
import FoodMenu from "../models/FoodMenu.js";

// GET ALL FOOD MENU
export const getFoodMenu = asyncHandler(async (req, res) => {
  const menu = await FoodMenu.find().sort({ createdAt: -1 });

  res.status(200).json(menu);
});

// ADD FOOD MENU
export const addFoodMenu = asyncHandler(async (req, res) => {
  const { day, mealType, items, description } = req.body;

  if (
    !day ||
    !mealType ||
    !Array.isArray(items) ||
    items.length === 0
  ) {
    res.status(400);
    throw new Error("Please fill all food menu fields");
  }

  const menu = await FoodMenu.create({
    day,
    mealType,
    items,
    description: description || ""
  });

  res.status(201).json({
    message: "Food menu added successfully",
    menu
  });
});

// UPDATE FOOD MENU
export const updateFoodMenu = asyncHandler(async (req, res) => {
  const { day, mealType, items, description } = req.body;

  if (
    !day ||
    !mealType ||
    !Array.isArray(items) ||
    items.length === 0
  ) {
    res.status(400);
    throw new Error("Please fill all food menu fields");
  }

  const menu = await FoodMenu.findByIdAndUpdate(
    req.params.id,
    { day, mealType, items, description: description || "" },
    { new: true, runValidators: true }
  );

  if (!menu) {
    res.status(404);
    throw new Error("Food menu not found");
  }

  res.status(200).json({
    message: "Food menu updated successfully",
    menu
  });
});

// DELETE FOOD MENU
export const deleteFoodMenu = asyncHandler(async (req, res) => {
  const menu = await FoodMenu.findById(req.params.id);

  if (!menu) {
    res.status(404);
    throw new Error("Food menu not found");
  }

  await menu.deleteOne();

  res.status(200).json({
    message: "Food menu deleted successfully"
  });
});
