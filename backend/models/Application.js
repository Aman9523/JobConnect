
const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema(
  {
    candidate: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    job: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Job",
      required: true
    },

    resume: {
      type: String,
      default: ""
    },

    coverLetter: {
      type: String,
      trim: true,
      maxlength: 2000
    },

    status: {
      type: String,
      enum: ["Pending", "Shortlisted", "Rejected", "Accepted"],
      default: "Pending"
    }
  },
  { timestamps: true }
);

// Prevent a candidate from applying to the same job twice
applicationSchema.index(
  { candidate: 1, job: 1 },
  { unique: true }
);

module.exports = mongoose.model("Application", applicationSchema);
