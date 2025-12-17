const Application = require("../apply/apply.model");
const Payment = require("../payment/payment.model");

exports.applyJob = async (req, res) => {
  try {
    const userId = req.user._id;
    const jobId = req.params.jobId;

    // Check payment
    const payment = await Payment.findOne({
      user: userId,
      status: "SUCCESS",
    });

    if (!payment) {
      return res.status(403).json({
        message: "Payment required before applying",
      });
    }

    // Check CV
    if (!req.file) {
      return res.status(400).json({ message: "CV is required" });
    }

    // Prevent duplicate application
    const alreadyApplied = await Application.findOne({
      user: userId,
      job: jobId,
    });

    if (alreadyApplied) {
      return res.status(400).json({ message: "Already applied" });
    }

    // Create application
    const application = await Application.create({
      user: userId,
      job: jobId,
      cv: req.file.path,
      payment: payment._id,
    });

    res.status(201).json({
      message: "Application submitted successfully",
      application,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getAllApplications = async (req, res) => {
  try {
    const { status } = req.query;
    const filter = status ? { status } : {};

    const applications = await Application.find(filter)
      .populate("user", "name email")
      .populate("job", "title");

    res.status(200).json({
      success: true,
      count: applications.length,
      applications,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.updateApplicationStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const allowedStatus = ["PENDING", "ACCEPTED", "REJECTED"];
    if (!allowedStatus.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid application status",
      });
    }

    const application = await Application.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Application status updated",
      application,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
