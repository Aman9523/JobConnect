
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  MapPin,
  BriefcaseBusiness,
  Clock,
  ArrowRight
} from "lucide-react";
import api from "../services/api";

const Jobs = () => {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const response = await api.get("/jobs");
        setJobs(response.data.jobs || []);
      } catch (error) {
        setError(
          error.response?.data?.message ||
          "Failed to load jobs."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  const filteredJobs = jobs.filter((job) => {
    const searchText = search.toLowerCase();

    return (
      job.title?.toLowerCase().includes(searchText) ||
      job.company?.toLowerCase().includes(searchText) ||
      job.location?.toLowerCase().includes(searchText) ||
      job.skills?.some((skill) =>
        skill.toLowerCase().includes(searchText)
      )
    );
  });

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Page Header */}
      <section className="bg-gradient-to-r from-blue-700 to-indigo-700 text-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-4xl font-bold">
            Find Your Next Opportunity
          </h1>

          <p className="text-blue-100 mt-3 text-sm sm:text-lg">
            Explore jobs and take the next step in your career.
          </p>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mt-8">
            <div className="flex items-center bg-white rounded-xl shadow-lg p-2">
              <Search className="text-gray-400 ml-2 shrink-0" size={22} />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by job title, company, location or skill..."
                className="flex-1 min-w-0 px-3 py-3 text-gray-800 outline-none text-sm sm:text-base"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Job Listings */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">

        <div className="flex flex-wrap justify-between items-center gap-3 mb-7">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              Available Jobs
            </h2>

            <p className="text-gray-500 text-sm mt-1">
              {loading
                ? "Loading opportunities..."
                : `${filteredJobs.length} job(s) found`}
            </p>
          </div>
        </div>

        {loading && (
          <div className="text-center py-16">
            <p className="text-gray-600">Loading jobs...</p>
          </div>
        )}

        {error && (
          <div className="bg-red-100 text-red-700 p-4 rounded-lg">
            {error}
          </div>
        )}

        {!loading && !error && filteredJobs.length === 0 && (
          <div className="bg-white rounded-xl p-10 text-center shadow-sm">
            <BriefcaseBusiness
              size={45}
              className="mx-auto text-gray-400"
            />

            <h3 className="text-xl font-bold text-gray-800 mt-4">
              No Jobs Found
            </h3>

            <p className="text-gray-500 mt-2">
              Try searching with a different keyword.
            </p>
          </div>
        )}

        {!loading && !error && filteredJobs.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">

            {filteredJobs.map((job) => (
              <div
                key={job._id}
                className="bg-white border border-gray-100 rounded-xl p-5 sm:p-6 shadow-sm hover:shadow-md transition"
              >
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4">

                  <div className="min-w-0">
                    <h3 className="text-xl font-bold text-gray-900 break-words">
                      {job.title}
                    </h3>

                    <p className="text-blue-600 font-semibold mt-1">
                      {job.company}
                    </p>

                    <div className="flex flex-wrap gap-3 mt-3 text-sm text-gray-500">
                      <span className="flex items-center gap-1">
                        <MapPin size={16} />
                        {job.location}
                      </span>

                      <span className="flex items-center gap-1">
                        <BriefcaseBusiness size={16} />
                        {job.jobType}
                      </span>
                    </div>
                  </div>

                  <span className="self-start bg-green-100 text-green-700 text-xs font-semibold px-3 py-1.5 rounded-full">
                    {job.status || "Active"}
                  </span>
                </div>

                <p className="text-gray-600 text-sm mt-5 line-clamp-3">
                  {job.description}
                </p>

                {job.salary && (
                  <p className="text-gray-800 font-semibold mt-4">
                    Salary: {job.salary}
                  </p>
                )}

                {job.skills?.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-4">
                    {job.skills.slice(0, 5).map((skill) => (
                      <span
                        key={skill}
                        className="bg-blue-50 text-blue-700 text-xs px-3 py-1.5 rounded-full"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                )}

                <div className="border-t mt-5 pt-5 flex justify-between items-center gap-3">
                  <span className="text-xs text-gray-400 flex items-center gap-1">
                    <Clock size={14} />
                    Job Opportunity
                  </span>

                  <Link
                    to={`/jobs/${job._id}`}
                    className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2.5 rounded-lg text-sm font-semibold hover:bg-blue-700 transition"
                  >
                    View Details
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            ))}

          </div>
        )}
      </section>
    </div>
  );
};

export default Jobs;
