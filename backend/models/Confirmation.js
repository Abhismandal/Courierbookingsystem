const mongoose = require("mongoose");

const confirmationSchema = new mongoose.Schema(
  {
    bookingId: String,
    paymentId: String,
    userEmail: String,
    confirmedAt: String,
    status: { type: String, default: "Confirmed" }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Confirmation", confirmationSchema);
