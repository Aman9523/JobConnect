
const User = require("../models/User");
const cloudinary = require("../config/cloudinary");
const path = require("path");
const { Readable } = require("stream");

// Upload a buffer to Cloudinary
const uploadToCloudinary = (buffer, publicId) => {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: "jobconnect/resumes",
        public_id: publicId,
        resource_type: "raw"
      },
      (error, result) => {
        if (error) {
          reject(error);
        } else {
          resolve(result);
        }
      }
    );

    Readable.from(buffer).pipe(uploadStream);
  });
};

// @desc Upload candidate resume
// @route POST /api/profile/resume
// @access Candidate
const uploadResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please select a resume to upload."
      });
    }

    const extension = path.extname(req.file.originalname).toLowerCase();

    const publicId = `${req.user.id}-${Date.now()}${extension}`;

    const result = await uploadToCloudinary(req.file.buffer, publicId);

    const user = await User.findByIdAndUpdate(
      req.user.id,
      {
        $set: {
          resume: result.secure_url,
          resumePublicId: result.public_id,
          resumeResourceType: "raw"
        }
      },
      {
        new: true,
        runValidators: true
      }
    ).select("-password");

    if (!user) {
      await cloudinary.uploader.destroy(result.public_id, {
        resource_type: "raw"
      });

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
    console.error("Resume upload error:", error);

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
