const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();
const nodemailer = require("nodemailer");
const fs = require("fs");
const path = require("path");

const app = express();

app.use(cors());
app.use(express.json());

/* -------------------------------------
   ROUTES
--------------------------------------*/
app.use("/api/auth", require("./routes/auth"));
app.use("/api/booking", require("./routes/booking"));
app.use("/api/payment", require("./routes/payment"));
app.use("/api/admin", require("./routes/admin"));
app.use("/api/confirmation", require("./routes/confirmation"));

/* -------------------------------------
   SEND PAYMENT SUCCESS EMAIL API
--------------------------------------*/
app.post("/api/payment/send-email", async (req, res) => {
  try {
    const { email, amount, paymentId, method, mobile } = req.body;

    // Load email HTML template
    const templatePath = path.join(__dirname, "emailTemplates/payment_template.html");
    let htmlContent = fs.readFileSync(templatePath, "utf-8");

    // Replace placeholders
    htmlContent = htmlContent
      .replace(/{{amount}}/g, amount)
      .replace(/{{paymentId}}/g, paymentId)
      .replace(/{{method}}/g, method)
      .replace(/{{date}}/g, new Date().toLocaleString())
      .replace(/{{email}}/g, email);
     

    // Gmail Transporter
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,   // Your Gmail
        pass: process.env.EMAIL_PASS    // App Password
      },
    });

    // Send Email
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: "Payment Successful - Courier Booking System",
      html: htmlContent,
    });

    res.json({ success: true, message: "Email Sent Successfully" });

  } catch (err) {
    console.error("EMAIL ERROR:", err);
    res.status(500).json({ error: "Email sending failed" });
  }
});

/* -------------------------------------
   MONGODB CONNECTION
--------------------------------------*/
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.error(err));

/* -------------------------------------
   START SERVER
--------------------------------------*/
app.listen(5000, () => {
  console.log("🚀 Server running on port 5000");
});
