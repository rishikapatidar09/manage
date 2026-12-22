
import asyncHandler from "express-async-handler";
import Notice from "../models/Notice.js";

// GET ALL NOTICES
export const getNotices = asyncHandler(async (req, res) => {
  const notices = await Notice.find().sort({ createdAt: -1 });

  res.status(200).json(notices);
});

// ADD NOTICE
export const addNotice = asyncHandler(async (req, res) => {
  const { title, category, description, expiryDate } = req.body;

  if (!title?.trim() || !description?.trim()) {
    res.status(400);
    throw new Error("Please enter title and description");
  }

  const notice = await Notice.create({
    title,
    category: category || "General",
    description,
    expiryDate: expiryDate || null
  });

  res.status(201).json({
    message: "Notice published successfully",
    notice
  });
});

// UPDATE NOTICE
export const updateNotice = asyncHandler(async (req, res) => {
  const { title, category, description, expiryDate } = req.body;

  if (!title?.trim() || !description?.trim()) {
    res.status(400);
    throw new Error("Please enter title and description");
  }

  const notice = await Notice.findByIdAndUpdate(
    req.params.id,
    {
      title,
      category: category || "General",
      description,
      expiryDate: expiryDate || null
    },
    {
      new: true,
      runValidators: true
    }
  );

  if (!notice) {
    res.status(404);
    throw new Error("Notice not found");
  }

  res.status(200).json({
    message: "Notice updated successfully",
    notice
  });
});

// DELETE NOTICE
export const deleteNotice = asyncHandler(async (req, res) => {
  const notice = await Notice.findById(req.params.id);

  if (!notice) {
    res.status(404);
    throw new Error("Notice not found");
  }

  await notice.deleteOne();

  res.status(200).json({
    message: "Notice deleted successfully"
  });
});
