
import mongoose from "mongoose";

const noticeSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },

    category: {
      type: String,
      required: true,
      enum: [
        "General",
        "Important",
        "Event",
        "Holiday",
        "Fee"
      ],
      default: "General"
    },

    description: {
      type: String,
      required: true,
      trim: true
    },

    expiryDate: {
      type: Date,
      default: null
    }
  },
  { timestamps: true }
);

export default mongoose.model("Notice", noticeSchema);
