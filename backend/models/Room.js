
import mongoose from "mongoose";

const roomSchema = new mongoose.Schema(
  {
    roomNumber: {
      type: String,
      required: true,
      unique: true,
      trim: true
    },

    roomType: {
      type: String,
      enum: ["single", "double", "triple"],
      required: true
    },

    capacity: {
      type: Number,
      required: true,
      min: 1
    },

floor: {
  type: String,
  required: true,
  default: "Ground Floor"
},
    monthlyRent: {
      type: Number,
      required: true,
      min: 0
    },

    facilities: {
      type: [String],
      default: []
    },

    status: {
      type: String,
      enum: ["available", "full", "maintenance"],
      default: "available"
    }
  },
  { timestamps: true }
);

const Room = mongoose.model("Room", roomSchema);

export default Room;
