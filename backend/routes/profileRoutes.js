
const express = require("express");
const router = express.Router();
const path=require("path");

const {
  getProfile,
  updateProfile
} = require("../controllers/profileController");

const { uploadResume } = require("../controllers/resumeController");
const upload = require("../middleware/uploadMiddleware");

const { protect, authorizeRoles } = require("../middleware/authMiddleware");

// Candidate-only profile routes
router.use(protect, authorizeRoles("candidate"));

// Get candidate profile
router.get("/", getProfile);

// Update candidate profile
router.put("/", updateProfile);

// Upload candidate resume
router.post("/resume", upload.single("resume"), uploadResume);

// Download candidate resume
router.get("/resume", async (req, res) => {
  try {
    const User = require("../models/User");

    const user = await User.findById(req.user.id);

    if (!user || !user.resume) {
      return res.status(404).json({
        success: false,
        message: "Resume not found."
      });
    }

    const resumePath = path.join(
      __dirname,
      "../uploads/resumes",
      user.resume
    );

    return res.download(resumePath, user.resume, (error) => {
      if (error && !res.headersSent) {
        res.status(404).json({
          success: false,
          message: "Resume file not found."
        });
      }
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to download resume."
    });
  }
});
module.exports = router;
