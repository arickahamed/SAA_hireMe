const express = require("express");
const protect = require("../middlewares/authMiddleware");
const { makePayment } = require("../payment/payment.controller");

const router = express.Router();

router.post("/pay", protect, makePayment);

module.exports = router;
