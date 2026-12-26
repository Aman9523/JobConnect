
const User = require("../models/User");

// @desc    Get candidate profile
// @route   GET /api/profile
// @access  Candidate
const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "Candidate profile not found."
      });
    }

    res.status(200).json({
      success: true,
      message: "Profile fetched successfully!",
      profile: user
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch profile.",
      error: error.message
    });
  }
};

// @desc    Update candidate profile
// @route   PUT /api/profile
// @access  Candidate
const updateProfile = async (req, res) => {
  try {
    const allowedFields = [
      "name",
      "phone",
      "location",
      "skills",
      "education",
      "experience",
      "summary"
    ];

    const updates = {};

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    });

    if (
      updates.name !== undefined &&
      (typeof updates.name !== "string" || !updates.name.trim())
    ) {
      return res.status(400).json({
        success: false,
        message: "Name must be a non-empty string."
      });
    }

    if (updates.skills !== undefined && !Array.isArray(updates.skills)) {
      return res.status(400).json({
        success: false,
        message: "Skills must be provided as an array."
      });
    }

    if (
      updates.skills &&
      !updates.skills.every((skill) => typeof skill === "string")
    ) {
      return res.status(400).json({
        success: false,
        message: "Every skill must be a string."
      });
    }

    const user = await User.findByIdAndUpdate(
      req.user.id,
      { $set: updates },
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
      message: "Profile updated successfully!",
      profile: user
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Failed to update profile.",
      error: error.message
    });
  }
};

module.exports = {
  getProfile,
  updateProfile
};
