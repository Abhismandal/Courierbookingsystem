const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
  senderAddress: String,
  receiverAddress: String,
  bookingDate: String,
  weight: Number,
  amount: Number,
  userEmail: String,

  trackingId: String,
  status: {
    type: String,
    default: "Picked"
  },

  /* ===== ADDITIONS (SAFE) ===== */

  // ➕ Payment status
  isPaid: {
    type: Boolean,
    default: false
  },

  // ➕ Payment reference
  paymentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Payment",
    default: null
  },

  // ➕ Admin remarks (optional)
  remarks: {
    type: String,
    default: ""
  }
},
{
  timestamps: true // ➕ createdAt & updatedAt
});

module.exports = mongoose.model("Booking", bookingSchema);
