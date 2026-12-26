
import { useEffect, useState } from "react";
import {
  User,
  Mail,
  MapPin,
  Phone,
  GraduationCap,
  BriefcaseBusiness,
  Save,
  Upload,
  Download,
  FileText,
  Code,
  UserRound,
  CheckCircle,
  AlertCircle
} from "lucide-react";
import api from "../services/api";

const CandidateProfile = () => {
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    phone: "",
    location: "",
    skills: [],
    education: "",
    experience: "Fresher",
    summary: ""
  });

  const [skillsText, setSkillsText] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [resumeName, setResumeName] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await api.get("/profile");
        const data =
          response.data.profile ||
          response.data.user ||
          response.data;

        setProfile({
          name: data.name || "",
          email: data.email || "",
          phone: data.phone || "",
          location: data.location || "",
          skills: data.skills || [],
          education: data.education || "",
          experience: data.experience || "Fresher",
          summary: data.summary || ""
        });

        setSkillsText((data.skills || []).join(", "));
        setResumeName(data.resume || "");
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Failed to load profile."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value
    });
  };

  const handleSave = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setMessage("");
      setError("");

      const updatedProfile = {
        ...profile,
        skills: skillsText
          .split(",")
          .map((skill) => skill.trim())
          .filter(Boolean)
      };

      const response = await api.put(
        "/profile",
        updatedProfile
      );

      const data =
        response.data.profile ||
        response.data.user ||
        response.data;

      setProfile((previous) => ({
        ...previous,
        ...data
      }));

      setSkillsText(
        (data.skills || updatedProfile.skills).join(", ")
      );

      setMessage("Profile updated successfully!");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Failed to update profile."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleResumeUpload = async (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const allowedTypes = [
      "application/pdf",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    ];

    if (!allowedTypes.includes(file.type)) {
      setError("Please upload a PDF or DOCX file.");
      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Resume size must be less than 5 MB.");
      e.target.value = "";
      return;
    }

    const formData = new FormData();
    formData.append("resume", file);

    setUploading(true);
    setMessage("");
    setError("");

    try {
      await api.post("/profile/resume", formData, {
        headers: {
          "Content-Type": "multipart/form-data"
        }
      });

      setResumeName(file.name);
      setMessage("Resume uploaded successfully!");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Resume upload failed."
      );
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const handleResumeDownload = async () => {
    setError("");

    try {
      const response = await api.get("/profile/resume", {
        responseType: "blob"
      });

      const blobUrl = window.URL.createObjectURL(
        new Blob([response.data])
      );

      const link = document.createElement("a");
      link.href = blobUrl;
      link.download = resumeName || "MyResume";
      document.body.appendChild(link);
      link.click();
      link.remove();

      window.URL.revokeObjectURL(blobUrl);
    } catch (err) {
      setError(
        "Unable to download resume. Please try again."
      );
    }
  };

  const inputStyle =
    "w-full border border-gray-200 rounded-lg px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition bg-white";

  const labelStyle =
    "block text-sm font-semibold text-gray-700 mb-2";

  const getInitials = () => {
    return profile.name
      ? profile.name
          .split(" ")
          .filter(Boolean)
          .slice(0, 2)
          .map((word) => word[0].toUpperCase())
          .join("")
      : "U";
  };

  if (loading) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center bg-gray-50">
        <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mb-4" />
        <p className="text-gray-500 font-medium">
          Loading your profile...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-7 sm:py-10 overflow-x-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">

        {/* Page Header */}
        <div className="mb-7">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
            My Profile
          </h1>
          <p className="text-gray-500 mt-2 text-sm sm:text-base">
            Manage your personal information, skills and resume.
          </p>
        </div>

        {/* Profile Overview */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 sm:p-7 mb-7">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-blue-600 text-white flex items-center justify-center text-2xl font-bold shrink-0">
              {getInitials()}
            </div>

            <div className="min-w-0">
              <h2 className="text-xl font-bold text-gray-900 break-words">
                {profile.name || "Your Name"}
              </h2>
              <p className="text-gray-500 text-sm mt-1 break-all">
                {profile.email}
              </p>

              <div className="flex flex-wrap items-center gap-3 mt-3 text-sm text-gray-500">
                <span className="inline-flex items-center gap-1.5">
                  <BriefcaseBusiness size={15} />
                  {profile.experience}
                </span>

                {profile.location && (
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin size={15} />
                    {profile.location}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Success Message */}
        {message && (
          <div className="mb-5 p-4 rounded-xl bg-green-50 border border-green-200 text-green-700 flex items-center gap-2 text-sm">
            <CheckCircle size={19} className="shrink-0" />
            {message}
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="mb-5 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 flex items-center gap-2 text-sm">
            <AlertCircle size={19} className="shrink-0" />
            {error}
          </div>
        )}

        {/* Profile Form */}
        <form onSubmit={handleSave}>

          {/* Personal Information */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 sm:p-8 mb-7">

            <div className="flex items-center gap-3 mb-7">
              <div className="p-2.5 rounded-xl bg-blue-50 text-blue-600">
                <UserRound size={22} />
              </div>

              <div>
                <h2 className="text-lg font-bold text-gray-900">
                  Personal Information
                </h2>
                <p className="text-xs text-gray-500 mt-1">
                  Your basic contact and education details.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

              {/* Name */}
              <div>
                <label className={labelStyle}>
                  Full Name
                </label>
                <div className="relative">
                  <User
                    className="absolute left-3 top-3.5 text-gray-400"
                    size={18}
                  />
                  <input
                    type="text"
                    name="name"
                    value={profile.name}
                    onChange={handleChange}
                    required
                    placeholder="Enter your full name"
                    className={`${inputStyle} pl-10`}
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className={labelStyle}>
                  Email Address
                </label>
                <div className="relative">
                  <Mail
                    className="absolute left-3 top-3.5 text-gray-400"
                    size={18}
                  />
                  <input
                    type="email"
                    value={profile.email}
                    disabled
                    className={`${inputStyle} pl-10 bg-gray-50 text-gray-500 cursor-not-allowed`}
                  />
                </div>
                <p className="text-xs text-gray-400 mt-1">
                  Email address cannot be changed here.
                </p>
              </div>

              {/* Phone */}
              <div>
                <label className={labelStyle}>
                  Phone Number
                </label>
                <div className="relative">
                  <Phone
                    className="absolute left-3 top-3.5 text-gray-400"
                    size={18}
                  />
                  <input
                    type="tel"
                    name="phone"
                    value={profile.phone}
                    onChange={handleChange}
                    placeholder="Enter phone number"
                    className={`${inputStyle} pl-10`}
                  />
                </div>
              </div>

              {/* Location */}
              <div>
                <label className={labelStyle}>
                  Location
                </label>
                <div className="relative">
                  <MapPin
                    className="absolute left-3 top-3.5 text-gray-400"
                    size={18}
                  />
                  <input
                    type="text"
                    name="location"
                    value={profile.location}
                    onChange={handleChange}
                    placeholder="e.g. Hyderabad"
                    className={`${inputStyle} pl-10`}
                  />
                </div>
              </div>

              {/* Education */}
              <div>
                <label className={labelStyle}>
                  Education
                </label>
                <div className="relative">
                  <GraduationCap
                    className="absolute left-3 top-3.5 text-gray-400"
                    size={18}
                  />
                  <input
                    type="text"
                    name="education"
                    value={profile.education}
                    onChange={handleChange}
                    placeholder="e.g. BCA Graduate"
                    className={`${inputStyle} pl-10`}
                  />
                </div>
              </div>

              {/* Experience */}
              <div>
                <label className={labelStyle}>
                  Experience
                </label>
                <div className="relative">
                  <BriefcaseBusiness
                    className="absolute left-3 top-3.5 text-gray-400"
                    size={18}
                  />
                  <select
                    name="experience"
                    value={profile.experience}
                    onChange={handleChange}
                    className={`${inputStyle} pl-10`}
                  >
                    <option value="Fresher">Fresher</option>
                    <option value="Less than 1 year">
                      Less than 1 year
                    </option>
                    <option value="1-2 years">1-2 years</option>
                    <option value="3-5 years">3-5 years</option>
                    <option value="5+ years">5+ years</option>
                  </select>
                </div>
              </div>

            </div>
          </div>

          {/* Skills and Summary */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 sm:p-8 mb-7">

            <div className="flex items-center gap-3 mb-7">
              <div className="p-2.5 rounded-xl bg-purple-50 text-purple-600">
                <Code size={22} />
              </div>

              <div>
                <h2 className="text-lg font-bold text-gray-900">
                  Skills & Professional Summary
                </h2>
                <p className="text-xs text-gray-500 mt-1">
                  Highlight your strengths and experience.
                </p>
              </div>
            </div>

            {/* Skills */}
            <div className="mb-6">
              <label className={labelStyle}>
                Technical Skills
              </label>

              <input
                type="text"
                value={skillsText}
                onChange={(e) => setSkillsText(e.target.value)}
                placeholder="React, Node.js, MongoDB, JavaScript"
                className={inputStyle}
              />

              <p className="text-xs text-gray-500 mt-2">
                Separate each skill with a comma.
              </p>
            </div>

            {/* Summary */}
            <div>
              <label className={labelStyle}>
                Professional Summary
              </label>

              <textarea
                name="summary"
                value={profile.summary}
                onChange={handleChange}
                rows={6}
                maxLength={1000}
                placeholder="Write a short introduction about yourself, your technical skills and career goals..."
                className={`${inputStyle} resize-y`}
              />

              <p className="text-xs text-gray-400 text-right mt-1">
                {profile.summary.length}/1000 characters
              </p>
            </div>

            {/* Save Button */}
            <div className="border-t border-gray-100 mt-7 pt-6">
              <button
                type="submit"
                disabled={saving}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-7 py-3.5 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Save size={19} />
                {saving ? "Saving Profile..." : "Save Profile"}
              </button>
            </div>
          </div>
        </form>

        {/* Resume Section */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 sm:p-8">

          <div className="flex items-center gap-3 mb-6">
            <div className="p-2.5 rounded-xl bg-orange-50 text-orange-600">
              <FileText size={22} />
            </div>

            <div>
              <h2 className="text-lg font-bold text-gray-900">
                My Resume
              </h2>
              <p className="text-xs text-gray-500 mt-1">
                Upload and manage your latest resume.
              </p>
            </div>
          </div>

          <p className="text-sm text-gray-500 mb-5">
            Upload your resume in PDF or DOCX format. Maximum file size: 5 MB.
          </p>

          <div className="border border-dashed border-gray-300 rounded-xl p-4 sm:p-5">

            <div className="flex flex-col sm:flex-row sm:items-center gap-4">

              {/* Resume Information */}
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                  <FileText size={25} />
                </div>

                <div className="min-w-0">
                  <p className="font-semibold text-gray-800">
                    {resumeName
                      ? "Resume available"
                      : "No resume uploaded"}
                  </p>

                  <p className="text-sm text-gray-500 truncate mt-1">
                    {resumeName ||
                      "Upload your resume to get started."}
                  </p>
                </div>
              </div>

              {/* Resume Actions */}
              <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">

                <label className="flex items-center justify-center gap-2 px-4 py-3 bg-blue-600 text-white rounded-lg font-semibold cursor-pointer hover:bg-blue-700 transition text-sm">
                  <Upload size={18} />
                  {uploading ? "Uploading..." : "Upload Resume"}

                  <input
                    type="file"
                    accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                    onChange={handleResumeUpload}
                    disabled={uploading}
                    className="hidden"
                  />
                </label>

                {resumeName && (
                  <button
                    type="button"
                    onClick={handleResumeDownload}
                    className="flex items-center justify-center gap-2 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition text-sm"
                  >
                    <Download size={18} />
                    Download
                  </button>
                )}

              </div>
            </div>
          </div>

          <p className="text-xs text-gray-400 mt-4">
            Your resume can be downloaded from your account whenever needed.
          </p>
        </div>

      </div>
    </div>
  );
};

export default CandidateProfile;
