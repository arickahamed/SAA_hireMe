const Payment = require("../payment/payment.model");
const { processMockPayment } = require("../payment/payment.service");

exports.makePayment = async (req, res) => {
  try {
    const amount = 100;
    const userId = req.user._id;

    const paymentResult = await processMockPayment(amount);

    if (paymentResult.status !== "SUCCESS") {
      return res.status(400).json({ message: "Payment failed" });
    }

    const payment = await Payment.create({
      user: userId,
      amount,
      status: "SUCCESS",
      transactionId: paymentResult.transactionId,
    });

    res.status(201).json({
      message: "Payment successful",
      payment,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getAllPayments = async (req, res) => {
  try {
    const payments = await Payment.find()
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: payments.length,
      payments,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/**
 * GET REVENUE STATS
 * GET /api/admin/payments/stats
 */
exports.getRevenueStats = async (req, res) => {
  try {
    const payments = await Payment.find({ status: "SUCCESS" });

    const totalRevenue = payments.reduce(
      (sum, payment) => sum + payment.amount,
      0
    );

    res.status(200).json({
      success: true,
      totalPayments: payments.length,
      totalRevenue,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
