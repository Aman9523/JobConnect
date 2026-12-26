
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  BriefcaseBusiness,
  Clock,
  CheckCircle,
  XCircle,
  FileText,
  MapPin,
  CalendarDays,
  ArrowRight,
  Search
} from "lucide-react";
import api from "../services/api";

const CandidateDashboard = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const response = await api.get("/applications/my-applications");
        setApplications(response.data.applications || []);
      } catch (error) {
        setError(
          error.response?.data?.message ||
            "Failed to load your applications."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchApplications();
  }, []);

  const pendingCount = applications.filter(
    (app) => app.status === "Pending"
  ).length;

  const shortlistedCount = applications.filter(
    (app) => app.status === "Shortlisted"
  ).length;

  const acceptedCount = applications.filter(
    (app) => app.status === "Accepted"
  ).length;

  const rejectedCount = applications.filter(
    (app) => app.status === "Rejected"
  ).length;

  const statCards = [
    {
      title: "Total Applications",
      value: applications.length,
      icon: BriefcaseBusiness,
      color: "text-blue-600",
      bg: "bg-blue-50"
    },
    {
      title: "Pending",
      value: pendingCount,
      icon: Clock,
      color: "text-yellow-600",
      bg: "bg-yellow-50"
    },
    {
      title: "Shortlisted",
      value: shortlistedCount,
      icon: CheckCircle,
      color: "text-indigo-600",
      bg: "bg-indigo-50"
    },
    {
      title: "Accepted",
      value: acceptedCount,
      icon: CheckCircle,
      color: "text-green-600",
      bg: "bg-green-50"
    }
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

  const getStatusIcon = (status) => {
    switch (status) {
      case "Shortlisted":
      case "Accepted":
        return <CheckCircle size={16} />;

      case "Rejected":
        return <XCircle size={16} />;

      default:
        return <Clock size={16} />;
    }
  };

  if (loading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center">
        <p className="text-gray-600">Loading your dashboard...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-6 sm:py-10 overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Dashboard Header */}
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-5 mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
              Candidate Dashboard
            </h1>

            <p className="text-sm sm:text-base text-gray-600 mt-2">
              Track your applications and discover new career opportunities.
            </p>
          </div>

          <Link
            to="/jobs"
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-blue-600 text-white px-5 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            <Search size={19} />
            Find More Jobs
          </Link>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-lg mb-6 text-sm">
            {error}
          </div>
        )}

        {!error && (
          <>
            {/* Statistics */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 mb-8 sm:mb-10">
              {statCards.map((card) => {
                const Icon = card.icon;

                return (
                  <div
                    key={card.title}
                    className="bg-white p-4 sm:p-6 rounded-xl shadow-sm border border-gray-100 min-w-0"
                  >
                    <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-lg ${card.bg} flex items-center justify-center`}>
                      <Icon className={card.color} size={24} />
                    </div>

                    <p className="text-xs sm:text-sm text-gray-500 mt-3 sm:mt-4">
                      {card.title}
                    </p>

                    <h2 className="text-2xl sm:text-3xl font-bold mt-1 text-gray-900">
                      {card.value}
                    </h2>
                  </div>
                );
              })}
            </div>

            {/* Applications Section */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">

              <div className="p-4 sm:p-6 border-b flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
                <div>
                  <h2 className="text-lg sm:text-xl font-bold text-gray-900">
                    My Applications
                  </h2>

                  <p className="text-sm text-gray-500 mt-1">
                    Keep track of your job application progress.
                  </p>
                </div>

                <span className="text-sm font-medium text-gray-500">
                  {applications.length} application(s)
                </span>
              </div>

              {/* Empty State */}
              {applications.length === 0 && (
                <div className="p-8 sm:p-12 text-center">
                  <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto">
                    <FileText className="text-blue-600" size={30} />
                  </div>

                  <h3 className="text-lg font-bold text-gray-900 mt-5">
                    No applications yet
                  </h3>

                  <p className="text-sm text-gray-500 mt-2 max-w-md mx-auto">
                    You haven't applied for any jobs yet. Explore available
                    opportunities and take the next step in your career.
                  </p>

                  <Link
                    to="/jobs"
                    className="inline-flex items-center gap-2 mt-6 bg-blue-600 text-white px-5 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
                  >
                    Browse Jobs
                    <ArrowRight size={18} />
                  </Link>
                </div>
              )}

              {/* Application Cards */}
              {applications.length > 0 && (
                <div className="divide-y divide-gray-100">
                  {applications.map((application) => (
                    <div
                      key={application._id}
                      className="p-4 sm:p-6"
                    >
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4">

                        {/* Job Information */}
                        <div className="min-w-0 flex-1">
                          <h3 className="text-base sm:text-lg font-bold text-gray-900 break-words">
                            {application.job?.title || "Job unavailable"}
                          </h3>

                          <p className="text-sm text-gray-600 mt-1">
                            {application.job?.company || "Company unavailable"}
                          </p>

                          {application.job?.location && (
                            <p className="text-sm text-gray-500 mt-3 flex items-center gap-2">
                              <MapPin size={16} />
                              {application.job.location}
                            </p>
                          )}

                          <p className="text-xs sm:text-sm text-gray-500 mt-3 flex items-center gap-2">
                            <CalendarDays size={16} />
                            Applied on:{" "}
                            {application.createdAt
                              ? new Date(application.createdAt).toLocaleDateString()
                              : "Date unavailable"}
                          </p>
                        </div>

                        {/* Application Status */}
                        <div className="flex flex-col items-start sm:items-end gap-3">
                          <span
                            className={`inline-flex items-center gap-2 px-3 py-2 rounded-full text-xs sm:text-sm font-semibold ${getStatusStyle(application.status)}`}
                          >
                            {getStatusIcon(application.status)}
                            {application.status}
                          </span>

                          {application.job?._id && (
                            <Link
                              to={`/jobs/${application.job._id}`}
                              className="inline-flex items-center gap-2 text-blue-600 text-sm font-semibold hover:text-blue-800"
                            >
                              View Job
                              <ArrowRight size={16} />
                            </Link>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

            </div>

            {/* Career Tip */}
            <div className="mt-8 bg-blue-50 border border-blue-100 rounded-xl p-5 sm:p-6">
              <h3 className="font-bold text-blue-900">
                Keep moving forward!
              </h3>

              <p className="text-sm text-blue-800 mt-2 leading-relaxed">
                Keep your profile updated, upload your latest resume, and
                regularly explore new opportunities to improve your chances
                of getting hired.
              </p>

              <Link
                to="/candidate/profile"
                className="inline-block mt-4 text-sm font-semibold text-blue-700 hover:underline"
              >
                Update My Profile →
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default CandidateDashboard;
