
const express = require("express");
const router = express.Router();

const {
  getAdminStats,
  getAllUsers,
  getAllJobs,
  getAllApplications,
  deleteJobByAdmin,
} = require("../controllers/adminController");

const {
  protect,
  authorizeRoles,
} = require("../middleware/authMiddleware");

// Only administrators can access these routes
router.use(protect, authorizeRoles("admin"));

// Admin dashboard statistics
router.get("/stats", getAdminStats);

// Get all registered users
router.get("/users", getAllUsers);

// Get all jobs
router.get("/jobs", getAllJobs);

// Get all applications
router.get("/applications", getAllApplications);

// Delete a job
router.delete("/jobs/:id", deleteJobByAdmin);

module.exports = router;
