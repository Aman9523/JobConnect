
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  BriefcaseBusiness,
  Users,
  Clock,
  CheckCircle,
  Download,
  PlusCircle,
  MapPin,
  Pencil,
  Trash2,
} from "lucide-react";
import api from "../services/api";

const RecruiterDashboard = () => {
  const [stats, setStats] = useState({});
  const [jobs, setJobs] = useState([]);
  const [applicants, setApplicants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState(null);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError("");

      const [statsResponse, jobsResponse, applicantsResponse] =
        await Promise.all([
          api.get("/recruiter/stats"),
          api.get("/recruiter/jobs"),
          api.get("/recruiter/applicants"),
        ]);

      setStats(statsResponse.data.stats || {});
      setJobs(jobsResponse.data.jobs || []);
      setApplicants(applicantsResponse.data.applications || []);
    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Failed to load recruiter dashboard."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const updateStatus = async (applicationId, status) => {
    try {
      setUpdatingId(applicationId);

      await api.put(
        `/recruiter/applications/${applicationId}/status`,
        { status }
      );

      setApplicants((previous) =>
        previous.map((application) =>
          application._id === applicationId
            ? { ...application, status }
            : application
        )
      );

      setStats((previous) => {
        const updated = { ...previous };

        const keys = {
          Pending: "pendingApplications",
          Shortlisted: "shortlistedApplications",
          Rejected: "rejectedApplications",
          Accepted: "acceptedApplications",
        };

        // Refresh authoritative counts after the status update.
        return updated;
      });

      const response = await api.get("/recruiter/stats");
      setStats(response.data.stats || {});
    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Failed to update application status."
      );
    } finally {
      setUpdatingId(null);
    }
  };


  const downloadResume = async (applicationId) => {
    try {
      const response = await api.get(
        `/recruiter/applications/${applicationId}/resume`,
        { responseType: "blob" }
      );

      const contentType = response.headers["content-type"] || "";

      let extension = ".pdf";

      if (contentType.includes("wordprocessingml")) {
        extension = ".docx";
      }

      const blob = new Blob([response.data], {
        type: contentType || "application/pdf"
      });

      const fileURL = window.URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = fileURL;
      link.download = `candidate-resume-${applicationId}${extension}`;

      document.body.appendChild(link);
      link.click();
      link.remove();

      window.URL.revokeObjectURL(fileURL);

    } catch (error) {
      console.error("Resume download error:", error);
      alert("Unable to download candidate resume.");
    }
  };

  const deleteJob = async (jobId, jobTitle) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${jobTitle}"? This action cannot be undone.`
    );

    if (!confirmed) return;

    try {
      await api.delete(`/jobs/${jobId}`);

      setJobs((previousJobs) =>
        previousJobs.filter((job) => job._id !== jobId)
      );

      const response = await api.get("/recruiter/stats");
      setStats(response.data.stats || {});

      alert("Job deleted successfully!");
    } catch (error) {
      alert(
        error.response?.data?.message || "Failed to delete job."
      );
    }
  };


  const toggleJobStatus = async (job) => {
    const newStatus = job.status === "Active" ? "Closed" : "Active";

    try {
      await api.put(`/jobs/${job._id}`, {
        status: newStatus,
      });

      setJobs((previousJobs) =>
        previousJobs.map((item) =>
          item._id === job._id
            ? { ...item, status: newStatus }
            : item
        )
      );

      const response = await api.get("/recruiter/stats");
      setStats(response.data.stats || {});

      alert(`Job ${newStatus.toLowerCase()} successfully!`);
    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Failed to update job status."
      );
    }
  };

  const statCards = [
    {
      title: "Total Jobs",
      value: stats.totalJobs || 0,
      icon: <BriefcaseBusiness size={24} className="text-blue-600" />,
      bg: "bg-blue-50",
    },
    {
      title: "Active Jobs",
      value: stats.activeJobs || 0,
      icon: <CheckCircle size={24} className="text-green-600" />,
      bg: "bg-green-50",
    },
    {
      title: "Total Applicants",
      value: stats.totalApplications || 0,
      icon: <Users size={24} className="text-purple-600" />,
      bg: "bg-purple-50",
    },
    {
      title: "Pending Applications",
      value: stats.pendingApplications || 0,
      icon: <Clock size={24} className="text-yellow-600" />,
      bg: "bg-yellow-50",
    },
  ];

  const getStatusStyle = (status) => {
    switch (status) {
      case "Shortlisted":
        return "bg-blue-100 text-blue-700";
      case "Accepted":
        return "bg-green-100 text-green-700";
      case "Rejected":
        return "bg-red-100 text-red-700";
      default:
        return "bg-yellow-100 text-yellow-700";
    }
  };

  if (loading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4">
        <p className="text-gray-600 text-base sm:text-lg">
          Loading recruiter dashboard...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-6 sm:py-10 overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-7 sm:mb-9">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
              Recruiter Dashboard
            </h1>
            <p className="text-sm sm:text-base text-gray-600 mt-2">
              Manage your jobs and review candidate applications.
            </p>
          </div>

          <Link
            to="/recruiter/jobs/create"
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-blue-600 text-white px-5 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            <PlusCircle size={20} />
            Post a Job
          </Link>
        </div>

        {error && (
          <div className="bg-red-100 text-red-700 p-4 rounded-lg mb-6 text-sm">
            {error}
            <button
              onClick={fetchDashboardData}
              className="ml-3 underline font-semibold"
            >
              Try again
            </button>
          </div>
        )}

        {!error && (
          <>
            {/* Statistics */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 mb-8 sm:mb-10">
              {statCards.map((card) => (
                <div
                  key={card.title}
                  className="bg-white p-3 sm:p-6 rounded-xl shadow-sm border border-gray-100 min-w-0"
                >
                  <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-lg ${card.bg} flex items-center justify-center`}>
                    {card.icon}
                  </div>

                  <p className="text-xs sm:text-sm text-gray-500 mt-3 sm:mt-4">
                    {card.title}
                  </p>

                  <h2 className="text-2xl sm:text-3xl font-bold mt-1 text-gray-900">
                    {card.value}
                  </h2>
                </div>
              ))}
            </div>

            {/* Posted Jobs */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 mb-8 sm:mb-10 overflow-hidden">
              <div className="p-4 sm:p-6 border-b">
                <h2 className="text-lg sm:text-xl font-bold text-gray-900">
                  My Posted Jobs
                </h2>
              </div>

              {jobs.length === 0 ? (
                <p className="p-6 text-center text-gray-500 text-sm">
                  You haven't posted any jobs yet.
                </p>
              ) : (
                <div className="divide-y">
                  {jobs.map((job) => (
                    <div
                      key={job._id}
                      className="p-4 sm:p-6 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4"
                    >
                      <div className="min-w-0">
                        <h3 className="text-base sm:text-lg font-semibold text-gray-900 break-words">
                          {job.title}
                        </h3>

                        <p className="text-sm text-gray-600 mt-1">
                          {job.company}
                        </p>

                        <p className="text-sm text-gray-500 mt-2 flex items-center gap-1">
                          <MapPin size={15} className="shrink-0" />
                          {job.location}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`px-3 py-1 rounded-full text-xs sm:text-sm font-semibold ${job.status === "Active"
                            ? "bg-green-100 text-green-700"
                            : "bg-gray-100 text-gray-700"
                            }`}
                        >
                          {job.status}
                        </span>


                        <button
                          onClick={() => toggleJobStatus(job)}
                          className={`px-3 py-2 rounded-lg text-sm font-semibold transition ${job.status === "Active"
                            ? "bg-orange-50 text-orange-700 hover:bg-orange-100"
                            : "bg-green-50 text-green-700 hover:bg-green-100"
                            }`}
                        >
                          {job.status === "Active" ? "Close Job" : "Reopen Job"}
                        </button>


                        <span className="text-xs sm:text-sm text-gray-500">
                          {job.jobType}
                        </span>

                        <Link
                          to={`/recruiter/jobs/${job._id}/edit`}
                          className="flex items-center gap-1 px-3 py-2 rounded-lg bg-blue-50 text-blue-700 text-sm font-semibold hover:bg-blue-100"
                        >
                          <Pencil size={15} />
                          Edit
                        </Link>

                        <button
                          onClick={() => deleteJob(job._id, job.title)}
                          className="flex items-center gap-1 px-3 py-2 rounded-lg bg-red-50 text-red-600 text-sm font-semibold hover:bg-red-100 transition"
                        >
                          <Trash2 size={15} />
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Candidate Applications */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="p-4 sm:p-6 border-b">
                <h2 className="text-lg sm:text-xl font-bold text-gray-900">
                  Candidate Applications
                </h2>
                <p className="text-xs sm:text-sm text-gray-500 mt-1">
                  Review candidates and manage their application status.
                </p>
              </div>

              {applicants.length === 0 ? (
                <p className="p-6 text-center text-gray-500 text-sm">
                  No candidates have applied yet.
                </p>
              ) : (
                <div className="divide-y">
                  {applicants.map((application) => (
                    <div
                      key={application._id}
                      className="p-4 sm:p-6"
                    >
                      <div className="flex flex-col lg:flex-row lg:justify-between gap-5">

                        {/* Candidate Details */}
                        <div className="min-w-0 flex-1">
                          <h3 className="text-base sm:text-lg font-bold text-gray-900 break-words">
                            {application.candidate?.name || "Candidate"}
                          </h3>

                          <p className="text-sm text-gray-600 mt-1 break-all">
                            {application.candidate?.email}
                          </p>

                          <p className="text-sm text-gray-500 mt-3">
                            Applied for:
                            <span className="font-semibold text-gray-700 ml-1">
                              {application.job?.title || "Job unavailable"}
                            </span>
                          </p>

                          {application.candidate?.location && (
                            <p className="text-sm text-gray-500 mt-2 flex items-center gap-1">
                              <MapPin size={15} />
                              {application.candidate.location}
                            </p>
                          )}

                          {application.candidate?.skills?.length > 0 && (
                            <div className="flex flex-wrap gap-2 mt-3">
                              {application.candidate.skills.map((skill) => (
                                <span
                                  key={skill}
                                  className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs"
                                >
                                  {skill}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>

                        {/* Application Actions */}
                        <div className="w-full lg:w-56 flex flex-col gap-3">
                          <span
                            className={`text-center px-3 py-2 rounded-full text-sm font-semibold ${getStatusStyle(application.status)}`}
                          >
                            {application.status}
                          </span>

                          <select
                            value={application.status}
                            disabled={updatingId === application._id}
                            onChange={(e) =>
                              updateStatus(application._id, e.target.value)
                            }
                            className="w-full border border-gray-300 rounded-lg px-3 py-3 text-sm outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                          >
                            <option value="Pending">Pending</option>
                            <option value="Shortlisted">Shortlisted</option>
                            <option value="Rejected">Rejected</option>
                            <option value="Accepted">Accepted</option>
                          </select>

                          <button
                            onClick={() => downloadResume(application._id)}
                            className="w-full flex items-center justify-center gap-2 bg-gray-100 text-gray-700 px-3 py-3 rounded-lg text-sm font-semibold hover:bg-gray-200 transition"
                          >
                            <Download size={16} />
                            Download Resume
                          </button>
                        </div>
                      </div>

                      {application.coverLetter && (
                        <div className="mt-5 bg-gray-50 p-4 rounded-lg">
                          <p className="text-sm font-semibold text-gray-700 mb-2">
                            Cover Letter
                          </p>
                          <p className="text-sm text-gray-600 leading-relaxed break-words">
                            {application.coverLetter}
                          </p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default RecruiterDashboard;
