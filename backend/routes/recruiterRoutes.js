
const express = require("express");
const router = express.Router();
const {
  getRecruiterJobs,
  getRecruiterApplicants,
  updateApplicationStatus,
  getRecruiterStats,
  downloadCandidateResume
} = require("../controllers/recruiterController");

const {
  protect,
  authorizeRoles
} = require("../middleware/authMiddleware");

// All recruiter routes require recruiter authentication
router.use(protect, authorizeRoles("recruiter"));

// Get all jobs posted by logged-in recruiter
router.get("/jobs", getRecruiterJobs);

// Get applicants for recruiter's jobs
router.get("/applicants", getRecruiterApplicants);

// Update application status
router.put("/applications/:id/status", updateApplicationStatus);
// Get recruiter dashboard statistics
router.get("/stats", getRecruiterStats);

// Download resume of a candidate who applied to recruiter's job
router.get(
  "/applications/:id/resume",
  downloadCandidateResume
);
module.exports = router;
