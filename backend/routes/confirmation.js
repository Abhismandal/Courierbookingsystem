const router = require("express").Router();
const Confirmation = require("../models/Confirmation");

router.post("/", async (req, res) => {
  try {
    console.log("CONFIRMATION API HIT:", req.body);

    const { bookingId, paymentId, userEmail } = req.body;

    if (!bookingId || !paymentId || !userEmail) {
      return res.status(400).send("Missing confirmation data");
    }

    const confirmation = await Confirmation.create({
      bookingId,
      paymentId,
      userEmail,
      confirmedAt: new Date().toLocaleString()
    });

    res.json(confirmation);
  } catch (err) {
    console.error("CONFIRMATION ERROR:", err);
    res.status(500).send("Confirmation save failed");
  }
});

module.exports = router;
