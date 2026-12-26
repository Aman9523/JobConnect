
const Job = require("../models/Job");

// @desc    Create a new job
// @route   POST /api/jobs
// @access  Recruiter
const createJob = async (req, res) => {
  try {
    const {
      title,
      company,
      location,
      jobType,
      salary,
      description,
      requirements,
      skills
    } = req.body;

    if (!title || !company || !location || !jobType || !description) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required job details."
      });
    }

    const job = await Job.create({
      title,
      company,
      location,
      jobType,
      salary,
      description,
      requirements,
      skills,
      recruiter: req.user.id
    });

    res.status(201).json({
      success: true,
      message: "Job created successfully!",
      job
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to create job.",
      error: error.message
    });
  }
};

// @desc    Get all active jobs
// @route   GET /api/jobs
// @access  Public
const getAllJobs = async (req, res) => {
  try {
    const jobs = await Job.find({ status: "Active" })
      .populate("recruiter", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: jobs.length,
      jobs
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch jobs.",
      error: error.message
    });
  }
};

// @desc    Get single job
// @route   GET /api/jobs/:id
// @access  Public
const getJobById = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id)
      .populate("recruiter", "name email");

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found."
      });
    }

    res.status(200).json({
      success: true,
      job
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Invalid job ID or request.",
      error: error.message
    });
  }
};

// @desc    Update a job
// @route   PUT /api/jobs/:id
// @access  Recruiter
const updateJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found."
      });
    }

    if (job.recruiter.toString() !== req.user.id.toString()) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to update this job."
      });
    }

    const allowedFields = [
      "title",
      "company",
      "location",
      "jobType",
      "salary",
      "description",
      "requirements",
      "skills",
      "status"
    ];

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        job[field] = req.body[field];
      }
    });

    const updatedJob = await job.save();

    res.status(200).json({
      success: true,
      message: "Job updated successfully!",
      job: updatedJob
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Failed to update job.",
      error: error.message
    });
  }
};

// @desc    Delete a job
// @route   DELETE /api/jobs/:id
// @access  Recruiter
const deleteJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found."
      });
    }

    if (job.recruiter.toString() !== req.user.id.toString()) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to delete this job."
      });
    }

    await job.deleteOne();

    res.status(200).json({
      success: true,
      message: "Job deleted successfully!"
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Failed to delete job.",
      error: error.message
    });
  }
};

module.exports = {
  createJob,
  getAllJobs,
  getJobById,
  updateJob,
  deleteJob
};
