
import mongoose from "mongoose";

const studentSchema = new mongoose.Schema({

  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
    unique: true
  },

  phone: {
    type: String,
    required: true
  },

  guardianName: {
    type: String,
    required: true
  },

  guardianPhone: {
    type: String,
    required: true
  },

  address: {
    type: String,
    required: true
  },

  course: String,

  courseYear: String,

  joiningDate: Date,

  room: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Room",
    default: null
  },

  status: {
    type: String,
    enum: ["pending", "active", "rejected"],
    default: "pending"
  }

}, { timestamps: true });

const Student = mongoose.model("Student", studentSchema);

export default Student;
