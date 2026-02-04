const nodemailer = require("nodemailer");

const sendPaymentEmail = async ({ email, amount, paymentId, method }) => {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER, 
      pass: process.env.EMAIL_PASS  
    }
  });

  const mailOptions = {
    from: `"Courier Booking System" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: "Payment Successful - Courier Booking System",
    html: `
      <h2>Payment Successful 🎉</h2>
      <p>Dear customer,</p>
      <p>Your payment has been successfully processed.</p>

      <p><strong>Payment Details:</strong></p>
      <ul>
        <li>Amount Paid: <b>₹${amount}</b></li>
        <li>Payment ID: <b>${paymentId}</b></li>
        <li>Payment Method: <b>${method}</b></li>
      </ul>

      <p>Thank you for using our courier service!</p>
    `
  };

  await transporter.sendMail(mailOptions);
};

module.exports = sendPaymentEmail;
