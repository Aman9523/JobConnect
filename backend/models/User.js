
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },

    password: {
      type: String,
      required: true,
      minlength: 8,
      select: false
    },

    role: {
      type: String,
      enum: ["candidate", "recruiter", "admin"],
      default: "candidate"
    },

    phone: {
      type: String,
      trim: true,
      default: ""
    },

    location: {
      type: String,
      trim: true,
      default: ""
    },

    skills: {
      type: [String],
      default: []
    },

    education: {
      type: String,
      trim: true,
      default: ""
    },

    experience: {
      type: String,
      trim: true,
      default: "Fresher"
    },

    summary: {
      type: String,
      trim: true,
      maxlength: 1000,
      default: ""
    },
    resume: {
      type: String,
      default: ""
    },

    resumePublicId: {
      type: String,
      default: ""
    },

    resumeResourceType: {
      type: String,
      default: "raw"
    },
    resumeDeliveryType: {
      type: String,
      enum: ["upload", "private", "authenticated"],
      default: "upload"
    },
  },

  {
    timestamps: true
  }
);

// Hash password before saving
userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

// Compare entered password with hashed password
userSchema.methods.comparePassword = async function (enteredPassword) {
  return bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model("User", userSchema);
