
import { Link } from "react-router-dom";
import {
  Search,
  Users,
  TrendingUp,
  BriefcaseBusiness,
  ArrowRight,
  CheckCircle
} from "lucide-react";

const Home = () => {
  const features = [
    {
      icon: <Search size={30} />,
      title: "Explore Opportunities",
      description:
        "Discover job opportunities that match your skills, interests and career goals."
    },
    {
      icon: <Users size={30} />,
      title: "Connect with Recruiters",
      description:
        "Apply for jobs and connect with companies looking for talented professionals."
    },
    {
      icon: <TrendingUp size={30} />,
      title: "Grow Your Career",
      description:
        "Track applications and take the next step towards your professional future."
    }
  ];

  return (
    <div className="bg-white">

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 via-white to-indigo-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-28">

          <div className="max-w-3xl mx-auto text-center">

            <span className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold mb-6">
              <BriefcaseBusiness size={16} />
              Your Career Starts Here
            </span>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight">
              Find Your Dream Job
              <span className="block text-blue-600 mt-2">
                Build Your Future
              </span>
            </h1>

            <p className="text-gray-600 text-base sm:text-lg mt-6 leading-relaxed max-w-2xl mx-auto">
              JobConnect brings talented candidates and
              great companies together. Discover opportunities,
              apply for jobs and grow your career.
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-4 mt-9">

              <Link
                to="/jobs"
                className="flex items-center justify-center gap-2 bg-blue-600 text-white px-7 py-3.5 rounded-lg font-semibold hover:bg-blue-700 transition"
              >
                Explore Jobs
                <ArrowRight size={19} />
              </Link>

              <Link
                to="/register"
                className="flex items-center justify-center gap-2 border border-gray-300 bg-white text-gray-800 px-7 py-3.5 rounded-lg font-semibold hover:bg-gray-50 transition"
              >
                Get Started
              </Link>

            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center mb-12">
            <p className="text-blue-600 font-semibold mb-2">
              WHY JOBCONNECT?
            </p>

            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
              Everything You Need to Move Forward
            </h2>

            <p className="text-gray-500 mt-3 max-w-2xl mx-auto">
              A simple platform designed to make your job
              search and recruitment experience easier.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-gray-50 border border-gray-100 p-7 sm:p-8 rounded-xl hover:shadow-lg transition"
              >
                <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-blue-100 text-blue-600 mb-5">
                  {feature.icon}
                </div>

                <h3 className="text-xl font-bold text-gray-900">
                  {feature.title}
                </h3>

                <p className="text-gray-600 mt-3 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 sm:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

            <div>
              <p className="text-blue-600 font-semibold mb-3">
                YOUR NEXT OPPORTUNITY
              </p>

              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 leading-tight">
                Make Your Next Career Move with Confidence
              </h2>

              <p className="text-gray-600 mt-5 leading-relaxed">
                Whether you're starting your career or looking
                for new talent, JobConnect provides the tools
                you need to move forward.
              </p>

              <div className="space-y-4 mt-7">

                {[
                  "Easy job searching and applications",
                  "Dedicated candidate and recruiter dashboards",
                  "Application status tracking",
                  "Simple job posting and candidate management"
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle
                      size={21}
                      className="text-green-600 shrink-0 mt-0.5"
                    />
                    <p className="text-gray-700">{item}</p>
                  </div>
                ))}

              </div>

              <Link
                to="/jobs"
                className="inline-flex items-center gap-2 mt-8 text-blue-600 font-semibold hover:text-blue-700"
              >
                Start Exploring
                <ArrowRight size={18} />
              </Link>
            </div>

            <div className="bg-blue-600 rounded-2xl p-8 sm:p-12 text-white">
              <BriefcaseBusiness size={48} className="mb-6" />

              <h3 className="text-2xl sm:text-3xl font-bold">
                Your Future Begins with One Opportunity.
              </h3>

              <p className="text-blue-100 mt-4 leading-relaxed">
                Take the next step in your career journey.
                Create your account and explore opportunities
                waiting for you.
              </p>

              <Link
                to="/register"
                className="inline-block mt-8 bg-white text-blue-700 px-6 py-3 rounded-lg font-bold hover:bg-blue-50 transition"
              >
                Join JobConnect
              </Link>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
