const router = require("express").Router();
const Booking = require("../models/Booking");

// TRACK COURIER BY TRACKING ID
router.get("/:trackingId", async (req, res) => {
  try {
    const booking = await Booking.findOne({
      trackingId: req.params.trackingId
    });

    if (!booking) {
      return res.status(404).send("Invalid Tracking ID");
    }

    res.json({
      trackingId: booking.trackingId,
      status: booking.status,
      from: booking.senderAddress,
      to: booking.receiverAddress
    });
  } catch (err) {
    res.status(500).send("Tracking failed");
  }
});

module.exports = router;
