
import mongoose from "mongoose";

const leaveSchema = new mongoose.Schema({

  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Student",
    required: true
  },

  fromDate: {
    type: Date,
    required: true
  },

  toDate: {
    type: Date,
    required: true
  },

  reason: {
    type: String,
    required: true
  },

  destination: String,

  status: {
    type: String,
    enum: ["Pending", "Approved", "Rejected"],
    default: "Pending"
  },

  adminNote: String

}, { timestamps: true });

const Leave = mongoose.model("Leave", leaveSchema);

export default Leave;
