const mongoose = require("mongoose");

const paymentSchema = new mongoose.Schema({
  bookingId: String,
  userEmail: String,
  cardHolder: String,
  amount: Number,
  transactionId: String,
  paidOn: String,

  /* ===== ADDITIONS (SAFE) ===== */

  // ➕ Payment method
  paymentMethod: {
    type: String,
    default: "Card"
  },

  // ➕ Payment status
  status: {
    type: String,
    default: "Success"
  },

  // ➕ Currency support
  currency: {
    type: String,
    default: "INR"
  },

  // ➕ Failure reason (future use)
  failureReason: {
    type: String,
    default: ""
  }
},
{
  timestamps: true // ➕ createdAt & updatedAt
});

module.exports = mongoose.model("Payment", paymentSchema);
