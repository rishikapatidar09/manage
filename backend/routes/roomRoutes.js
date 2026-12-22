import express from "express";

import {
  getRooms,
  addRoom,
  updateRoom,
  deleteRoom,
  allocateRoom,
  removeRoomAllocation
} from "../controllers/roomController.js";

const router = express.Router();

router.get("/", getRooms);
router.post("/", addRoom);
router.put("/:id", updateRoom);
router.delete("/:id", deleteRoom);

router.post("/room-allocation", allocateRoom);
router.delete("/remove-allocation/:studentId", removeRoomAllocation);

export default router;