
const express = require("express");
const router = express.Router();
const { Readable } = require("stream");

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
    const cloudinary = require("../config/cloudinary");

    const user = await User.findById(req.user.id);

    if (!user || !user.resumePublicId) {
      return res.status(404).json({
        success: false,
        message: "Resume not found."
      });
    }

    const extension = user.resumePublicId.split(".").pop();

    const downloadUrl = cloudinary.utils.private_download_url(
      user.resumePublicId,
      extension,
      {
        resource_type: "raw",
        type: user.resumeDeliveryType || "upload",
        expires_at: Math.floor(Date.now() / 1000) + 300,
        attachment: true
      }
    );

    const cloudinaryResponse = await fetch(downloadUrl);

    if (!cloudinaryResponse.ok || !cloudinaryResponse.body) {
      return res.status(404).json({
        success: false,
        message: "Resume file not found in cloud storage."
      });
    }

    const fileName = user.resumePublicId.split("/").pop();

    res.setHeader(
      "Content-Type",
      cloudinaryResponse.headers.get("content-type") ||
      "application/octet-stream"
    );

    res.setHeader(
      "Content-Disposition",
      `attachment; filename="${fileName}"`
    );

    Readable.fromWeb(cloudinaryResponse.body).pipe(res);

  } catch (error) {
    console.error("Candidate resume download error:", error);

    if (!res.headersSent) {
      res.status(500).json({
        success: false,
        message: "Failed to download resume."
      });
    }
  }
});


module.exports = router;
