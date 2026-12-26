
import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import {
  MapPin,
  BriefcaseBusiness,
  IndianRupee,
  CheckCircle,
  Send,
  ArrowLeft,
  Building2,
  FileText,
  Clock,
  Sparkles
} from "lucide-react";

import api from "../services/api";
import { useAuth } from "../context/AuthContext";

const JobDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();

  const [job, setJob] = useState(null);
  const [coverLetter, setCoverLetter] = useState("");
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchJob = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get(`/jobs/${id}`);
        setJob(response.data.job);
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

  const handleApply = async (e) => {
    e.preventDefault();

    if (!isAuthenticated) {
      navigate("/login");
      return;
    }

    try {
      setApplying(true);
      setError("");
      setMessage("");

      await api.post("/applications", {
        jobId: id,
        coverLetter
      });

      setMessage("Your application was submitted successfully!");
      setCoverLetter("");
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Failed to submit your application."
      );
    } finally {
      setApplying(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4">
        <p className="text-gray-600">Loading job details...</p>
      </div>
    );
  }

  if (error && !job) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-4">
        <FileText size={45} className="text-gray-400 mb-4" />

        <p className="text-red-600 text-center">{error}</p>

        <Link
          to="/jobs"
          className="mt-5 text-blue-600 font-semibold"
        >
          Back to Jobs
        </Link>
      </div>
    );
  }

  if (!job) return null;

  const canApply =
    isAuthenticated &&
    user?.role === "candidate" &&
    job.status !== "Closed";

  return (
    <div className="min-h-screen bg-gray-50 py-6 sm:py-10 overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Back Navigation */}
        <Link
          to="/jobs"
          className="inline-flex items-center gap-2 text-blue-600 font-semibold mb-6 hover:text-blue-800 transition"
        >
          <ArrowLeft size={18} />
          Back to Jobs
        </Link>

        {/* Job Header */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 sm:p-8 mb-6">

          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-5">

            <div className="min-w-0">
              <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-4">
                <Building2 className="text-blue-600" size={25} />
              </div>

              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 break-words">
                {job.title}
              </h1>

              <p className="text-lg text-blue-600 font-semibold mt-2">
                {job.company}
              </p>
            </div>

            <span
              className={`self-start px-4 py-2 rounded-full text-sm font-semibold ${
                job.status === "Closed"
                  ? "bg-red-100 text-red-700"
                  : "bg-green-100 text-green-700"
              }`}
            >
              {job.status}
            </span>

          </div>

          {/* Job Information */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8 pt-6 border-t border-gray-100">

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center shrink-0">
                <MapPin className="text-blue-600" size={20} />
              </div>

              <div className="min-w-0">
                <p className="text-xs text-gray-500">Location</p>
                <p className="text-sm font-semibold text-gray-800 break-words">
                  {job.location}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-purple-50 rounded-lg flex items-center justify-center shrink-0">
                <BriefcaseBusiness className="text-purple-600" size={20} />
              </div>

              <div>
                <p className="text-xs text-gray-500">Job Type</p>
                <p className="text-sm font-semibold text-gray-800">
                  {job.jobType}
                </p>
              </div>
            </div>

            {job.salary && (
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center shrink-0">
                  <IndianRupee className="text-green-600" size={20} />
                </div>

                <div className="min-w-0">
                  <p className="text-xs text-gray-500">Salary</p>
                  <p className="text-sm font-semibold text-gray-800 break-words">
                    {job.salary}
                  </p>
                </div>
              </div>
            )}

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-yellow-50 rounded-lg flex items-center justify-center shrink-0">
                <Clock className="text-yellow-600" size={20} />
              </div>

              <div>
                <p className="text-xs text-gray-500">Availability</p>
                <p className="text-sm font-semibold text-gray-800">
                  {job.status === "Closed" ? "Closed" : "Accepting Applications"}
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Job Description */}
          <div className="lg:col-span-2 space-y-6">

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 sm:p-8">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
                  <FileText className="text-blue-600" size={21} />
                </div>

                <h2 className="text-xl font-bold text-gray-900">
                  Job Description
                </h2>
              </div>

              <p className="text-gray-600 leading-7 whitespace-pre-line">
                {job.description}
              </p>
            </div>

            {/* Requirements */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 sm:p-8">

              <h2 className="text-xl font-bold text-gray-900 mb-5">
                Requirements
              </h2>

              {job.requirements?.length > 0 ? (
                <ul className="space-y-4">
                  {job.requirements.map((item, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-3 text-gray-600 leading-6"
                    >
                      <CheckCircle
                        size={19}
                        className="text-green-600 shrink-0 mt-1"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-gray-500">
                  No specific requirements listed.
                </p>
              )}

            </div>

            {/* Skills */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 sm:p-8">

              <h2 className="text-xl font-bold text-gray-900 mb-5">
                Required Skills
              </h2>

              <div className="flex flex-wrap gap-2">
                {job.skills?.length > 0 ? (
                  job.skills.map((skill) => (
                    <span
                      key={skill}
                      className="bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-sm font-medium"
                    >
                      {skill}
                    </span>
                  ))
                ) : (
                  <p className="text-gray-500">
                    No skills listed.
                  </p>
                )}
              </div>

            </div>
          </div>

          {/* Application Sidebar */}
          <div className="lg:col-span-1">

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 sm:p-6 lg:sticky lg:top-24">

              <div className="w-11 h-11 bg-blue-50 rounded-xl flex items-center justify-center mb-4">
                <Send className="text-blue-600" size={22} />
              </div>

              <h2 className="text-xl font-bold text-gray-900">
                Apply for this Job
              </h2>

              <p className="text-sm text-gray-500 mt-2">
                Take the next step toward your career opportunity.
              </p>

              {message && (
                <div className="bg-green-50 border border-green-200 text-green-700 p-4 rounded-lg mt-5 text-sm">
                  <div className="flex items-center gap-2 font-semibold">
                    <CheckCircle size={18} />
                    Application Successful
                  </div>

                  <p className="mt-2">{message}</p>

                  <Link
                    to="/candidate/dashboard"
                    className="inline-block mt-3 font-semibold underline"
                  >
                    View My Applications
                  </Link>
                </div>
              )}

              {error && job && (
                <div className="bg-red-50 border border-red-200 text-red-700 p-3 rounded-lg mt-4 text-sm">
                  {error}
                </div>
              )}

              {canApply ? (
                <form onSubmit={handleApply} className="mt-6">

                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Cover Letter
                  </label>

                  <textarea
                    value={coverLetter}
                    onChange={(e) => setCoverLetter(e.target.value)}
                    rows={7}
                    maxLength={2000}
                    placeholder="Introduce yourself and explain why you're suitable for this role..."
                    className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm resize-y"
                  />

                  <p className="text-xs text-gray-400 text-right mt-1">
                    {coverLetter.length}/2000 characters
                  </p>

                  <button
                    type="submit"
                    disabled={applying}
                    className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white py-3 rounded-lg font-semibold mt-4 hover:bg-blue-700 transition disabled:opacity-50"
                  >
                    <Send size={18} />
                    {applying ? "Submitting..." : "Submit Application"}
                  </button>

                </form>
              ) : (
                <div className="mt-6">

                  {job.status === "Closed" ? (
                    <div className="bg-red-50 text-red-700 p-4 rounded-lg text-sm">
                      Applications for this job are currently closed.
                    </div>
                  ) : !isAuthenticated ? (
                    <>
                      <p className="text-gray-500 text-sm mb-4">
                        Please log in as a candidate to apply for this job.
                      </p>

                      <Link
                        to="/login"
                        className="block text-center bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
                      >
                        Login to Apply
                      </Link>

                      <Link
                        to="/register"
                        className="block text-center text-blue-600 font-semibold mt-4 text-sm hover:underline"
                      >
                        Create Candidate Account
                      </Link>
                    </>
                  ) : (
                    <div className="bg-gray-50 p-4 rounded-lg text-sm text-gray-600">
                      Recruiter accounts cannot apply for jobs.
                    </div>
                  )}

                </div>
              )}

              <div className="mt-6 pt-5 border-t border-gray-100 flex items-start gap-2 text-xs text-gray-500">
                <Sparkles size={16} className="text-yellow-500 shrink-0" />
                Make sure your candidate profile and resume are up to date.
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default JobDetails;
