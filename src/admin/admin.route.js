const express = require("express");
const protect = require("../middlewares/authMiddleware");
const checkRole = require("../middlewares/roleMiddleware");

const {
  getAllUsers,
  updateUserRole,
  deleteUser,
} = require("../users/users.controller");

const { getAllJobs, deleteJob } = require("../jobs/jobs.controller");

const {
  getAllApplications,
  updateApplicationStatus,
} = require("../apply/apply.controller");

const {
  getAllPayments,
  getRevenueStats,
} = require("../payment/payment.controller");

const router = express.Router();

router.use(protect, checkRole("ADMIN"));

/* USERS */
router.get("/users", getAllUsers);
router.patch("/users/:id/role", updateUserRole);
router.delete("/users/:id", deleteUser);

/* JOBS */
router.get("/jobs", getAllJobs);
router.delete("/jobs/:id", deleteJob);

/* APPLICATIONS */
router.get("/applications", getAllApplications);
router.patch("/applications/:id/status", updateApplicationStatus);

/* PAYMENTS */
router.get("/payments", getAllPayments);
router.get("/payments/stats", getRevenueStats);

module.exports = router;
