const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  name: String,
  surname: String,
  email: String,
  gender: String,
  password: String,
  otp: String,              // 🔴 MUST be String
  isVerified: {
    type: Boolean,
    default: false
  },

  /* ===== ADDITIONS (SAFE) ===== */

  // ➕ Role (user / admin)
  role: {
    type: String,
    default: "user"
  },

  // ➕ Phone number (optional)
  phone: {
    type: String,
    default: ""
  },

  // ➕ Account status
  isActive: {
    type: Boolean,
    default: true
  },

  // ➕ Last login time
  lastLogin: {
    type: Date,
    default: null
  }
},
{
  timestamps: true   // ➕ createdAt & updatedAt
});

module.exports = mongoose.model("User", UserSchema);
