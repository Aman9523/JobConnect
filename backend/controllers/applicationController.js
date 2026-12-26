
const Application = require("../models/Application");
const Job = require("../models/Job");

// @desc    Apply for a job
// @route   POST /api/applications
// @access  Candidate
const applyForJob = async (req, res) => {
  try {
    const { jobId, coverLetter } = req.body;

    if (!jobId) {
      return res.status(400).json({
        success: false,
        message: "Job ID is required."
      });
    }

    if (!jobId.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({
        success: false,
        message: "Invalid job ID."
      });
    }

    const job = await Job.findOne({
      _id: jobId,
      status: "Active"
    });

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found or no longer active."
      });
    }

    const existingApplication = await Application.findOne({
      candidate: req.user.id,
      job: jobId
    });

    if (existingApplication) {
      return res.status(400).json({
        success: false,
        message: "You have already applied for this job."
      });
    }

    const application = await Application.create({
      candidate: req.user.id,
      job: jobId,
      coverLetter
    });

    res.status(201).json({
      success: true,
      message: "Job application submitted successfully!",
      application
    });

  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: "You have already applied for this job."
      });
    }

    res.status(500).json({
      success: false,
      message: "Failed to submit application.",
      error: error.message
    });
  }
};

// @desc    Get candidate's applications
// @route   GET /api/applications/my-applications
// @access  Candidate
const getMyApplications = async (req, res) => {
  try {
    const applications = await Application.find({
      candidate: req.user.id
    })
      .populate("job")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: applications.length,
      applications
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch applications.",
      error: error.message
    });
  }
};

// @desc    Get a specific candidate application
// @route   GET /api/applications/:id
// @access  Candidate
const getApplicationById = async (req, res) => {
  try {
    const application = await Application.findOne({
      _id: req.params.id,
      candidate: req.user.id
    }).populate("job");

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found."
      });
    }

    res.status(200).json({
      success: true,
      application
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Invalid application ID.",
      error: error.message
    });
  }
};

module.exports = {
  applyForJob,
  getMyApplications,
  getApplicationById
};
