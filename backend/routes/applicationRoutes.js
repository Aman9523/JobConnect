
const express = require("express");
const router = express.Router();

const {
  applyForJob,
  getMyApplications,
  getApplicationById
} = require("../controllers/applicationController");

const { protect, authorizeRoles } = require("../middleware/authMiddleware");

// All application routes require candidate authentication
router.use(protect, authorizeRoles("candidate"));

// Apply for a job
router.post("/", applyForJob);

// View my applications
router.get("/my-applications", getMyApplications);

// View a specific application
router.get("/:id", getApplicationById);

module.exports = router;
