const Payment = require("../../payment/payment.model");

exports.getAllPayments = async (req, res) => {
  const payments = await Payment.find().populate("user", "name email");
  res.json(payments);
};

exports.getRevenueStats = async (req, res) => {
  const payments = await Payment.find({ status: "SUCCESS" });

  const totalRevenue = payments.reduce((sum, p) => sum + p.amount, 0);

  res.json({
    totalPayments: payments.length,
    totalRevenue,
  });
};
