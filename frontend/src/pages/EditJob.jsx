
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  Save,
  BriefcaseBusiness,
  MapPin,
  Building2,
  IndianRupee,
  FileText,
  Code,
  ArrowLeft,
  CheckCircle
} from "lucide-react";
import api from "../services/api";

const EditJob = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    company: "",
    location: "",
    jobType: "Full-time",
    salary: "",
    description: "",
    requirements: "",
    skills: "",
    status: "Active"
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const response = await api.get(`/jobs/${id}`);
        const job = response.data.job;

        setFormData({
          title: job.title || "",
          company: job.company || "",
          location: job.location || "",
          jobType: job.jobType || "Full-time",
          salary: job.salary || "",
          description: job.description || "",
          requirements: Array.isArray(job.requirements)
            ? job.requirements.join("\n")
            : "",
          skills: Array.isArray(job.skills)
            ? job.skills.join(", ")
            : "",
          status: job.status || "Active"
        });
      } catch (error) {
        setError(
          error.response?.data?.message ||
            "Failed to load job details."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchJob();
  }, [id]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");

      const jobData = {
        ...formData,
        title: formData.title.trim(),
        company: formData.company.trim(),
        location: formData.location.trim(),
        salary: formData.salary.trim(),
        description: formData.description.trim(),
        requirements: formData.requirements
          .split("\n")
          .map((item) => item.trim())
          .filter(Boolean),
        skills: formData.skills
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean)
      };

      if (
        !jobData.title ||
        !jobData.company ||
        !jobData.location ||
        !jobData.description
      ) {
        setError("Please complete all required fields.");
        return;
      }

      await api.put(`/jobs/${id}`, jobData);

      alert("Job updated successfully!");
      navigate("/recruiter/dashboard");
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Failed to update job. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  const inputStyle =
    "w-full border border-gray-300 rounded-lg px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition bg-white";

  const labelStyle =
    "block text-sm font-semibold text-gray-700 mb-2";

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
        <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mb-4" />
        <p className="text-gray-600 font-medium">
          Loading job details...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-6 sm:py-10 overflow-x-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">

        {/* Back Button */}
        <button
          type="button"
          onClick={() => navigate("/recruiter/dashboard")}
          className="inline-flex items-center gap-2 text-blue-600 font-semibold mb-6 hover:text-blue-800"
        >
          <ArrowLeft size={18} />
          Back to Dashboard
        </button>

        {/* Main Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">

          {/* Header */}
          <div className="bg-blue-600 px-5 sm:px-8 py-7 sm:py-9 text-white">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white/15 rounded-xl flex items-center justify-center shrink-0">
                <BriefcaseBusiness size={27} />
              </div>

              <div>
                <h1 className="text-2xl sm:text-3xl font-bold">
                  Edit Job
                </h1>
                <p className="text-blue-100 text-sm mt-2">
                  Update your job listing details.
                </p>
              </div>
            </div>
          </div>

          <div className="p-5 sm:p-8">

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-lg mb-6 text-sm">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-7">

              {/* Basic Information */}
              <section>
                <div className="flex items-center gap-2 mb-5">
                  <Building2 className="text-blue-600" size={21} />
                  <h2 className="text-lg font-bold text-gray-900">
                    Basic Information
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                  <div>
                    <label className={labelStyle}>
                      Job Title <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="title"
                      value={formData.title}
                      onChange={handleChange}
                      required
                      maxLength={100}
                      placeholder="e.g. Frontend Developer"
                      className={inputStyle}
                    />
                  </div>

                  <div>
                    <label className={labelStyle}>
                      Company Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      required
                      placeholder="Enter company name"
                      className={inputStyle}
                    />
                  </div>

                  <div>
                    <label className={labelStyle}>
                      <span className="inline-flex items-center gap-2">
                        <MapPin size={16} />
                        Job Location <span className="text-red-500">*</span>
                      </span>
                    </label>
                    <input
                      type="text"
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                      required
                      placeholder="e.g. Hyderabad"
                      className={inputStyle}
                    />
                  </div>

                  <div>
                    <label className={labelStyle}>Job Type</label>
                    <select
                      name="jobType"
                      value={formData.jobType}
                      onChange={handleChange}
                      className={inputStyle}
                    >
                      <option value="Full-time">Full-time</option>
                      <option value="Part-time">Part-time</option>
                      <option value="Internship">Internship</option>
                      <option value="Remote">Remote</option>
                      <option value="Contract">Contract</option>
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label className={labelStyle}>
                      <span className="inline-flex items-center gap-2">
                        <IndianRupee size={16} />
                        Salary
                      </span>
                    </label>
                    <input
                      type="text"
                      name="salary"
                      value={formData.salary}
                      onChange={handleChange}
                      placeholder="e.g. 15000-25000 per month"
                      className={inputStyle}
                    />
                    <p className="text-xs text-gray-400 mt-2">
                      Mention the salary range and payment period.
                    </p>
                  </div>

                </div>
              </section>

              <div className="border-t border-gray-100" />

              {/* Description */}
              <section>
                <div className="flex items-center gap-2 mb-5">
                  <FileText className="text-blue-600" size={21} />
                  <h2 className="text-lg font-bold text-gray-900">
                    Job Description
                  </h2>
                </div>

                <label className={labelStyle}>
                  Describe the role and responsibilities
                  <span className="text-red-500"> *</span>
                </label>

                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows={6}
                  maxLength={5000}
                  required
                  placeholder="Explain the responsibilities, daily tasks, and expectations..."
                  className={`${inputStyle} resize-y`}
                />

                <p className="text-xs text-gray-400 text-right mt-1">
                  {formData.description.length}/5000 characters
                </p>
              </section>

              <div className="border-t border-gray-100" />

              {/* Requirements */}
              <section>
                <div className="flex items-center gap-2 mb-5">
                  <CheckCircle className="text-green-600" size={21} />
                  <h2 className="text-lg font-bold text-gray-900">
                    Candidate Requirements
                  </h2>
                </div>

                <label className={labelStyle}>Requirements</label>
                <textarea
                  name="requirements"
                  value={formData.requirements}
                  onChange={handleChange}
                  rows={5}
                  placeholder={"BCA or equivalent degree\nBasic JavaScript knowledge\nReact knowledge"}
                  className={`${inputStyle} resize-y`}
                />

                <p className="text-xs text-gray-500 mt-2">
                  Enter each requirement on a separate line.
                </p>
              </section>

              <div className="border-t border-gray-100" />

              {/* Skills */}
              <section>
                <div className="flex items-center gap-2 mb-5">
                  <Code className="text-blue-600" size={21} />
                  <h2 className="text-lg font-bold text-gray-900">
                    Required Skills
                  </h2>
                </div>

                <label className={labelStyle}>Skills</label>
                <input
                  type="text"
                  name="skills"
                  value={formData.skills}
                  onChange={handleChange}
                  placeholder="React, JavaScript, HTML, CSS, Node.js"
                  className={inputStyle}
                />

                <p className="text-xs text-gray-500 mt-2">
                  Separate skills with commas.
                </p>
              </section>

              <div className="border-t border-gray-100" />

              {/* Job Status */}
              <section>
                <div className="flex items-center gap-2 mb-5">
                  <BriefcaseBusiness className="text-blue-600" size={21} />
                  <h2 className="text-lg font-bold text-gray-900">
                    Job Status
                  </h2>
                </div>

                <label className={labelStyle}>Listing Status</label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className={inputStyle}
                >
                  <option value="Active">Active</option>
                  <option value="Closed">Closed</option>
                </select>

                <p className="text-xs text-gray-500 mt-2">
                  Closed jobs will no longer accept new applications.
                </p>
              </section>

              {/* Submit */}
              <div className="border-t border-gray-100 pt-6">
                <button
                  type="submit"
                  disabled={saving}
                  className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white py-3.5 rounded-lg font-semibold hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Save size={20} />
                  {saving ? "Saving Changes..." : "Update Job"}
                </button>

                <p className="text-xs text-gray-400 text-center mt-3">
                  Fields marked with * are required.
                </p>
              </div>

            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditJob;
