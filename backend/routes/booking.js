const router = require("express").Router();
const Booking = require("../models/Booking");

router.post("/", async (req, res) => {
  const { senderAddress, receiverAddress, bookingDate, weight, userEmail } = req.body;

  let amount = weight <= 4 ? 150 : weight <= 10 ? 1000 : 2000;

  const booking = await Booking.create({
    senderAddress,
    receiverAddress,
    bookingDate,
    weight,
    amount,
    userEmail,
    trackingId: "TRK" + Date.now()
  });

  res.json(booking);
});

router.get("/:id", async (req, res) => {
  const booking = await Booking.findById(req.params.id);
  res.json(booking);
});

router.get("/", async (req, res) => {
  res.json(await Booking.find().sort({ createdAt: -1 }));
});

module.exports = router;
