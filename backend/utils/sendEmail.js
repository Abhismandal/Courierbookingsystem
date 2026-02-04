const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

// =====================
// OTP EMAIL (ACTIVE ✅)
// =====================
const sendOTP = async (email, otp) => {
  try {
    await transporter.sendMail({
      from: `"Courier Booking Service" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "OTP Verification",
      html: `<h3>Your OTP is <b>${otp}</b></h3>`
    });

    console.log("✅ OTP MAIL SENT TO:", email);
  } catch (err) {
    console.error("❌ OTP MAIL ERROR:", err);
  }
};

// ==============================
// PAYMENT EMAIL (DISABLED ❌)
// ==============================
const sendPaymentMail = async () => {
  // intentionally disabled
  console.log("ℹ️ Payment email skipped");
};

module.exports = {
  sendOTP,
  sendPaymentMail
};
