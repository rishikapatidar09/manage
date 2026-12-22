
import mongoose from "mongoose";

const foodMenuSchema = new mongoose.Schema(
  {
    day: {
      type: String,
      required: true,
      enum: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday"
      ]
    },

    mealType: {
      type: String,
      required: true,
      enum: ["Breakfast", "Lunch", "Snacks", "Dinner"]
    },

    items: {
      type: [String],
      required: true
    },

    description: {
      type: String,
      default: ""
    }
  },
  { timestamps: true }
);

export default mongoose.model("FoodMenu", foodMenuSchema);
