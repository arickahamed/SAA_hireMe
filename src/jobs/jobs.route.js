const express = require("express");
const protect = require("../middlewares/authMiddleware");
const checkRole = require("../middlewares/roleMiddleware");
const {
  createJob,
  getAllJobs,
  getJobById,
  updateJob,
  deleteJob,
  getMyJobs,
} = require("../jobs/jobs.controller");

const router = express.Router();

/* PUBLIC */
router.get("/", getAllJobs);
router.get("/:id", getJobById);

/* EMPLOYEE */
router.post("/", protect, checkRole("EMPLOYEE"), createJob);
router.get("/my/jobs", protect, checkRole("EMPLOYEE"), getMyJobs);
router.patch("/:id", protect, checkRole("EMPLOYEE"), updateJob);
router.delete("/:id", protect, checkRole("EMPLOYEE"), deleteJob);

module.exports = router;
