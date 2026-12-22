
import mongoose from "mongoose";

const feeSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Student",
      required: true
    },

    title: {
      type: String,
      required: true,
      trim: true
    },

    amount: {
      type: Number,
      required: true,
      min: 1
    },

    month: {
      type: String,
      required: true,
      trim: true
    },

    dueDate: {
      type: Date,
      required: true
    },

status: {
  type: String,
  enum: ["pending", "partial", "paid", "overdue"],
  default: "pending"
}
  },
  { timestamps: true }
);

const Fee = mongoose.model("Fee", feeSchema);

export default Fee;
