
import mongoose from "mongoose";

const complaintSchema = new mongoose.Schema({

  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Student",
    required: true
  },

  title: {
    type: String,
    required: true
  },

  description: {
    type: String,
    required: true
  },

  category: {
    type: String,
    default: "Other"
  },

  status: {
    type: String,
    enum: ["Pending", "In Progress", "Resolved"],
    default: "Pending"
  },

  adminNote: String

}, { timestamps: true });

const Complaint = mongoose.model("Complaint", complaintSchema);

export default Complaint;
