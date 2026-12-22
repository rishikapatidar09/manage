
import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema({

  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Student",
    required: true
  },


fee: {
  type: mongoose.Schema.Types.ObjectId,
  ref: "Fee",
  required: true
},

  amount: {
    type: Number,
    required: true
  },

  method: {
    type: String,
    enum: ["cash", "upi", "bank", "other"],
    default: "cash"
  },

  transactionRef: String,

  receivedAt: {
    type: Date,
    default: Date.now
  },

  recordedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  }

}, { timestamps: true });

const Payment = mongoose.model("Payment", paymentSchema);

export default Payment;
