
const User = require("../models/User");
const cloudinary = require("../config/cloudinary");
const path = require("path");
const { Readable } = require("stream");

// Upload resume buffer to Cloudinary
const uploadToCloudinary = (buffer, publicId) => {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: "jobconnect/resumes",
        public_id: publicId,
        resource_type: "raw",
        type: "authenticated"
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

// Delete a Cloudinary resume
const deleteCloudinaryResume = async (publicId, deliveryType) => {
  if (!publicId) return;

  return cloudinary.uploader.destroy(publicId, {
    resource_type: "raw",
    type: deliveryType || "upload",
    invalidate: true
  });
};

// @desc Upload candidate resume
// @route POST /api/profile/resume
// @access Candidate
const uploadResume = async (req, res) => {
  let uploadedPublicId = null;

  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please select a resume to upload."
      });
    }

    const extension = path.extname(req.file.originalname).toLowerCase();

    const publicId = `${req.user.id}-${Date.now()}${extension}`;

    // Upload new resume
    const result = await uploadToCloudinary(
      req.file.buffer,
      publicId
    );

    uploadedPublicId = result.public_id;

    // Find existing candidate
    const user = await User.findById(req.user.id);

    if (!user) {
      await deleteCloudinaryResume(
        uploadedPublicId,
        "authenticated"
      );

      uploadedPublicId = null;

      return res.status(404).json({
        success: false,
        message: "Candidate profile not found."
      });
    }

    // Save old resume details before replacing
    const oldPublicId = user.resumePublicId;
    const oldDeliveryType = user.resumeDeliveryType || "upload";

    // Save new resume details
    user.resume = result.secure_url;
    user.resumePublicId = result.public_id;
    user.resumeResourceType = "raw";
    user.resumeDeliveryType = "authenticated";

    await user.save();

    // New resume is safely saved. Do not remove it in catch.
    uploadedPublicId = null;

    // Delete previous resume after successful database update
    if (oldPublicId && oldPublicId !== result.public_id) {
      try {
        const deletionResult = await deleteCloudinaryResume(
          oldPublicId,
          oldDeliveryType
        );

        if (deletionResult.result !== "ok" &&
            deletionResult.result !== "not found") {
          console.warn(
            "Previous resume cleanup warning:",
            deletionResult
          );
        }
      } catch (deleteError) {
        console.error(
          "Previous resume deletion failed:",
          deleteError
        );
      }
    }

    return res.status(200).json({
      success: true,
      message: "Resume uploaded successfully!",
      resume: user.resume
    });

  } catch (error) {
    console.error("Resume upload error:", error);

    // Remove newly uploaded file if database saving failed
    if (uploadedPublicId) {
      try {
        await deleteCloudinaryResume(
          uploadedPublicId,
          "authenticated"
        );
      } catch (cleanupError) {
        console.error(
          "New resume cleanup failed:",
          cleanupError
        );
      }
    }

    return res.status(500).json({
      success: false,
      message: "Failed to upload resume."
    });
  }
};

module.exports = {
  uploadResume
};
