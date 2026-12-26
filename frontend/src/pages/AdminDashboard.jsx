
import { useEffect, useState } from "react";
import {
  Users,
  BriefcaseBusiness,
  UserCheck,
  FileText,
  Trash2,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";
import api from "../services/api";

const AdminDashboard = () => {
  const [stats, setStats] = useState({});
  const [users, setUsers] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError("");

      const [statsRes, usersRes, jobsRes, applicationsRes] =
        await Promise.all([
          api.get("/admin/stats"),
          api.get("/admin/users"),
          api.get("/admin/jobs"),
          api.get("/admin/applications"),
        ]);

      setStats(statsRes.data.stats || {});
      setUsers(usersRes.data.users || []);
      setJobs(jobsRes.data.jobs || []);
      setApplications(applicationsRes.data.applications || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Failed to load admin dashboard."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const deleteJob = async (jobId, jobTitle) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${jobTitle}" and its applications?`
    );

    if (!confirmed) return;

    try {
      await api.delete(`/admin/jobs/${jobId}`);

      setJobs((previousJobs) =>
        previousJobs.filter((job) => job._id !== jobId)
      );

      await fetchDashboardData();

      alert("Job deleted successfully!");
    } catch (err) {
      alert(
        err.response?.data?.message || "Failed to delete job."
      );
    }
  };

  const statCards = [
    {
      label: "Total Users",
      value: stats.totalUsers ?? 0,
      icon: Users,
      color: "bg-blue-100 text-blue-600",
    },
    {
      label: "Candidates",
      value: stats.totalCandidates ?? 0,
      icon: UserCheck,
      color: "bg-green-100 text-green-600",
    },
    {
      label: "Recruiters",
      value: stats.totalRecruiters ?? 0,
      icon: Users,
      color: "bg-purple-100 text-purple-600",
    },
    {
      label: "Total Jobs",
      value: stats.totalJobs ?? 0,
      icon: BriefcaseBusiness,
      color: "bg-orange-100 text-orange-600",
    },
    {
      label: "Applications",
      value: stats.totalApplications ?? 0,
      icon: FileText,
      color: "bg-pink-100 text-pink-600",
    },
    {
      label: "Active Jobs",
      value: stats.activeJobs ?? 0,
      icon: ShieldCheck,
      color: "bg-teal-100 text-teal-600",
    },
  ];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600 font-medium">
          Loading admin dashboard...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <ShieldCheck className="text-indigo-600" size={28} />
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
                Admin Dashboard
              </h1>
            </div>
            <p className="text-gray-500">
              Monitor and manage your JobConnect platform.
            </p>
          </div>

          <button
            onClick={fetchDashboardData}
            className="flex items-center justify-center gap-2 px-4 py-2.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
          >
            <RefreshCw size={17} />
            Refresh Data
          </button>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl mb-6">
            {error}
            <button
              onClick={fetchDashboardData}
              className="underline font-semibold ml-2"
            >
              Try again
            </button>
          </div>
        )}

        {/* Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
          {statCards.map((card) => {
            const Icon = card.icon;

            return (
              <div
                key={card.label}
                className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500">
                      {card.label}
                    </p>
                    <h2 className="text-3xl font-bold text-gray-900 mt-2">
                      {card.value}
                    </h2>
                  </div>

                  <div className={`p-3 rounded-xl ${card.color}`}>
                    <Icon size={25} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Users */}
        <section className="bg-white rounded-2xl border border-gray-100 shadow-sm mb-8 overflow-hidden">
          <div className="p-5 border-b border-gray-100">
            <h2 className="text-xl font-bold text-gray-900">
              Registered Users
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Total registered accounts: {users.length}
            </p>
          </div>

          {users.length === 0 ? (
            <p className="p-6 text-gray-500">No users found.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[650px] text-left">
                <thead className="bg-gray-50 text-gray-500 text-sm">
                  <tr>
                    <th className="p-4">Name</th>
                    <th className="p-4">Email</th>
                    <th className="p-4">Role</th>
                    <th className="p-4">Joined</th>
                  </tr>
                </thead>

                <tbody>
                  {users.map((user) => (
                    <tr key={user._id} className="border-t border-gray-100">
                      <td className="p-4 font-medium text-gray-900">
                        {user.name}
                      </td>
                      <td className="p-4 text-gray-600">
                        {user.email}
                      </td>
                      <td className="p-4">
                        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 capitalize">
                          {user.role}
                        </span>
                      </td>
                      <td className="p-4 text-gray-500 text-sm">
                        {user.createdAt
                          ? new Date(user.createdAt).toLocaleDateString()
                          : "N/A"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* Jobs */}
        <section className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="p-5 border-b border-gray-100">
            <h2 className="text-xl font-bold text-gray-900">
              All Posted Jobs
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Total jobs: {jobs.length}
            </p>
          </div>

          {jobs.length === 0 ? (
            <p className="p-6 text-gray-500">No jobs found.</p>
          ) : (
            <div className="divide-y divide-gray-100">
              {jobs.map((job) => (
                <div
                  key={job._id}
                  className="p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
                >
                  <div>
                    <h3 className="font-bold text-gray-900">
                      {job.title}
                    </h3>

                    <p className="text-sm text-gray-600 mt-1">
                      {job.company} · {job.location}
                    </p>

                    <p className="text-xs text-gray-500 mt-2">
                      Recruiter: {job.recruiter?.name || "Unknown"}
                    </p>

                    <span
                      className={`inline-block mt-2 px-3 py-1 rounded-full text-xs font-semibold ${job.status === "Active"
                        ? "bg-green-100 text-green-700"
                        : "bg-gray-100 text-gray-600"
                        }`}
                    >
                      {job.status}
                    </span>
                  </div>

                  <button
                    onClick={() => deleteJob(job._id, job.title)}
                    className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 font-semibold text-sm transition"
                  >
                    <Trash2 size={16} />
                    Delete Job
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>

      
      {/* Applications */}
      <section className="bg-white rounded-2xl border border-gray-100 shadow-sm mt-8 overflow-hidden">
        <div className="p-5 border-b border-gray-100">
          <h2 className="text-xl font-bold text-gray-900">
            All Applications
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Total applications: {applications.length}
          </p>
        </div>

        {applications.length === 0 ? (
          <p className="p-6 text-gray-500">No applications found.</p>
        ) : (
          <div className="divide-y divide-gray-100">
            {applications.map((application) => (
              <div
                key={application._id}
                className="p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
              >
                <div>
                  <h3 className="font-bold text-gray-900">
                    {application.candidate?.name || "Unknown Candidate"}
                  </h3>

                  <p className="text-sm text-gray-500 mt-1">
                    {application.candidate?.email || "No email available"}
                  </p>

                  <p className="text-sm text-gray-700 mt-2">
                    Applied for:{" "}
                    <span className="font-semibold">
                      {application.job?.title || "Job unavailable"}
                    </span>
                  </p>

                  <p className="text-sm text-gray-500">
                    {application.job?.company || ""}
                  </p>

                  <p className="text-xs text-gray-400 mt-2">
                    Applied on:{" "}
                    {application.createdAt
                      ? new Date(application.createdAt).toLocaleDateString()
                      : "N/A"}
                  </p>
                </div>

                <span
                  className={`inline-block w-fit px-3 py-1 rounded-full text-xs font-semibold ${application.status === "Accepted"
                      ? "bg-green-100 text-green-700"
                      : application.status === "Rejected"
                        ? "bg-red-100 text-red-700"
                        : application.status === "Shortlisted"
                          ? "bg-blue-100 text-blue-700"
                          : "bg-yellow-100 text-yellow-700"
                    }`}
                >
                  {application.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </section>
      </div>
    </div>
  );
};

export default AdminDashboard;
