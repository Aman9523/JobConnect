
const Job = require("../models/Job");
const Application = require("../models/Application");
const User = require("../models/User");

// @desc    Get all jobs posted by logged-in recruiter
// @route   GET /api/recruiter/jobs
// @access  Recruiter
const getRecruiterJobs = async (req, res) => {
  try {
    const jobs = await Job.find({
      recruiter: req.user.id
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: jobs.length,
      jobs
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch recruiter jobs.",
      error: error.message
    });
  }
};

// @desc    Get applicants for recruiter's jobs
// @route   GET /api/recruiter/applicants
// @access  Recruiter
const getRecruiterApplicants = async (req, res) => {
  try {
    // Find jobs posted by this recruiter
    const jobs = await Job.find({
      recruiter: req.user.id
    }).select("_id");

    const jobIds = jobs.map((job) => job._id);

    // Find applications for those jobs
    const applications = await Application.find({
      job: { $in: jobIds }
    })
      .populate("candidate", "name email phone location skills education experience summary resume")
      .populate("job", "title company location jobType salary")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: applications.length,
      applications
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch applicants.",
      error: error.message
    });
  }
};


// @desc    Update applicant status
// @route   PUT /api/recruiter/applications/:id/status
// @access  Recruiter
const updateApplicationStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const Application = require("../models/Application");

    const allowedStatuses = [
      "Pending",
      "Shortlisted",
      "Rejected",
      "Accepted"
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid application status."
      });
    }

    // Find the application
    const application = await Application.findById(req.params.id)
      .populate("job");

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found."
      });
    }

    // Check that the recruiter owns the job
    if (application.job.recruiter.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to update this application."
      });
    }

    application.status = status;
    await application.save();

    res.status(200).json({
      success: true,
      message: "Application status updated successfully!",
      application
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update application status.",
      error: error.message
    });
  }
};
// @desc    Get recruiter dashboard statistics
// @route   GET /api/recruiter/stats
// @access  Recruiter
const getRecruiterStats = async (req, res) => {
  try {
    // Count jobs posted by this recruiter
    const totalJobs = await Job.countDocuments({
      recruiter: req.user.id
    });

    const activeJobs = await Job.countDocuments({
      recruiter: req.user.id,
      status: "Active"
    });

    const closedJobs = await Job.countDocuments({
      recruiter: req.user.id,
      status: "Closed"
    });

    // Get IDs of recruiter's jobs
    const jobs = await Job.find({
      recruiter: req.user.id
    }).select("_id");

    const jobIds = jobs.map((job) => job._id);

    // Count applications received
    const totalApplications = await Application.countDocuments({
      job: { $in: jobIds }
    });

    const pendingApplications = await Application.countDocuments({
      job: { $in: jobIds },
      status: "Pending"
    });

    const shortlistedApplications = await Application.countDocuments({
      job: { $in: jobIds },
      status: "Shortlisted"
    });

    const rejectedApplications = await Application.countDocuments({
      job: { $in: jobIds },
      status: "Rejected"
    });

    const acceptedApplications = await Application.countDocuments({
      job: { $in: jobIds },
      status: "Accepted"
    });

    res.status(200).json({
      success: true,
      stats: {
        totalJobs,
        activeJobs,
        closedJobs,
        totalApplications,
        pendingApplications,
        shortlistedApplications,
        rejectedApplications,
        acceptedApplications
      }
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch recruiter statistics.",
      error: error.message
    });
  }
};

// @desc    Download candidate resume
// @route   GET /api/recruiter/applications/:id/resume
// @access  Recruiter


const downloadCandidateResume = async (req, res) => {
  try {
    const application = await Application.findById(req.params.id)
      .populate("job");

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found."
      });
    }

    // Verify recruiter owns the job
    if (
      !application.job ||
      application.job.recruiter.toString() !== req.user.id
    ) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to download this resume."
      });
    }

    const candidate = await User.findById(application.candidate);

    if (!candidate || !candidate.resumePublicId) {
      return res.status(404).json({
        success: false,
        message: "Candidate resume not found."
      });
    }

    const cloudinary = require("../config/cloudinary");
    const { Readable } = require("stream");

    const extension = candidate.resumePublicId.split(".").pop();

    const downloadUrl = cloudinary.utils.private_download_url(
      candidate.resumePublicId,
      extension,
      {
        resource_type: "raw",
        type: candidate.resumeDeliveryType || "upload",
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

    const fileName = candidate.resumePublicId.split("/").pop();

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
    console.error("Recruiter resume download error:", error);

    if (!res.headersSent) {
      res.status(500).json({
        success: false,
        message: "Failed to download candidate resume."
      });
    }
  }
};

module.exports = {
  getRecruiterJobs,
  getRecruiterApplicants,
  updateApplicationStatus,
  getRecruiterStats,
  downloadCandidateResume
};