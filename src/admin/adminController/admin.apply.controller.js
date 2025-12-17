const Application = require("../../apply/apply.model");

exports.getAllApplications = async (req, res) => {
  const { status } = req.query;
  const filter = status ? { status } : {};

  const applications = await Application.find(filter)
    .populate("user", "name email")
    .populate("job", "title");

  res.json(applications);
};

exports.updateApplicationStatus = async (req, res) => {
  const { status } = req.body;

  const application = await Application.findByIdAndUpdate(
    req.params.id,
    { status },
    { new: true }
  );

  if (!application)
    return res.status(404).json({ message: "Application not found" });

  res.json({ message: "Status updated", application });
};
