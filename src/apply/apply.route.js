const express = require("express");
const protect = require("../middlewares/authMiddleware");
const uploadCV = require("../middlewares/uploadMiddleware");
const { applyJob } = require("../apply/apply.controller");

const router = express.Router();

router.post("/apply/:jobId", protect, uploadCV.single("cv"), applyJob);

module.exports = router;
