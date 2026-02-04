const router = require("express").Router();
const Payment = require("../models/Payment");
const Booking = require("../models/Booking");

router.post("/", async (req, res) => {
  try {
    console.log("PAYMENT BODY:", req.body);

    const { bookingId, amount, cardHolder, userEmail } = req.body;

    if (!bookingId) {
      return res.status(400).send("Booking ID missing");
    }

    const booking = await Booking.findById(bookingId);
    if (!booking) {
      return res.status(400).send("Invalid booking ID");
    }

    const payment = await Payment.create({
      bookingId,
      userEmail,
      cardHolder,
      amount,
      transactionId: "TXN" + Date.now(),
      paidOn: new Date().toLocaleString(),
      paymentMethod: "Card",
      status: "Success"
    });

    booking.isPaid = true;
    booking.status = "In Transit";
    booking.paymentId = payment._id;
    await booking.save(); // 🔥 IMPORTANT

    console.log("PAYMENT SAVED:", payment._id);

    res.json({
      message: "Payment successful",
      payment,
      bookingId
    });
  } catch (err) {
    console.error("PAYMENT ERROR:", err);
    res.status(500).send("Payment failed");
  }
});

module.exports = router;
