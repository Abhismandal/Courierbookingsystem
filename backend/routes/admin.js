const router = require("express").Router();
const Booking = require("../models/Booking");
const Payment = require("../models/Payment");

/*
==========================
GET ALL ORDERS
/api/admin/orders
==========================
*/
router.get("/orders", async (req, res) => {
  try {
    const orders = await Booking.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    console.error("ADMIN ORDERS ERROR:", err);
    res.status(500).send("Failed to fetch orders");
  }
});

/*
==========================
GET SINGLE ORDER DETAILS
/api/admin/order/:id
==========================
*/
router.get("/order/:id", async (req, res) => {
  try {
    const order = await Booking.findById(req.params.id);
    if (!order) return res.status(404).send("Order not found");
    res.json(order);
  } catch (err) {
    console.error("ORDER FETCH ERROR:", err);
    res.status(500).send("Failed to fetch order");
  }
});

/*
==========================
UPDATE ORDER STATUS
/api/admin/status/:id
==========================
*/
router.put("/status/:id", async (req, res) => {
  try {
    const { status } = req.body;

    await Booking.findByIdAndUpdate(req.params.id, {
      status
    });

    res.send("Order status updated");
  } catch (err) {
    console.error("STATUS UPDATE ERROR:", err);
    res.status(500).send("Failed to update status");
  }
});

/*
==========================
GET ALL PAYMENTS
/api/admin/payments
==========================
*/
router.get("/payments", async (req, res) => {
  try {
    const payments = await Payment.find().sort({ createdAt: -1 });
    res.json(payments);
  } catch (err) {
    console.error("ADMIN PAYMENTS ERROR:", err);
    res.status(500).send("Failed to fetch payments");
  }
});

/*
==========================
CANCEL ORDER
/api/admin/cancel/:id
==========================
*/
router.post("/cancel/:id", async (req, res) => {
  try {
    await Booking.findByIdAndDelete(req.params.id);
    res.send("Order cancelled");
  } catch (err) {
    console.error("CANCEL ERROR:", err);
    res.status(500).send("Cancel failed");
  }
});

module.exports = router;
