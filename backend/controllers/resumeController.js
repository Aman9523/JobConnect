
const User = require("../models/User");

// @desc    Upload candidate resume
// @route   POST /api/profile/resume
// @access  Candidate
const uploadResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please select a resume to upload."
      });
    }

    const user = await User.findByIdAndUpdate(
      req.user.id,
      {
        $set: {
          resume: req.file.filename
        }
      },
      {
        new: true,
        runValidators: true
      }
    ).select("-password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "Candidate profile not found."
      });
    }

    res.status(200).json({
      success: true,
      message: "Resume uploaded successfully!",
      resume: user.resume
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to upload resume.",
      error: error.message
    });
  }
};

module.exports = {
  uploadResume
};
