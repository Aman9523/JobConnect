
import { Link } from "react-router-dom";
import {
  Home,
  Search,
  ArrowRight,
  AlertCircle
} from "lucide-react";

const NotFound = () => {
  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-gradient-to-b from-blue-50 to-gray-50 px-4 py-12">
      <div className="max-w-xl w-full text-center">

        {/* Icon */}
        <div className="relative inline-flex items-center justify-center mb-6">
          <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center">
            <AlertCircle size={48} className="text-blue-600" />
          </div>

          <span className="absolute -top-2 -right-2 w-8 h-8 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center font-bold">
            !
          </span>
        </div>

        {/* Error Code */}
        <h1 className="text-8xl sm:text-9xl font-extrabold text-blue-600 tracking-tight">
          404
        </h1>

        {/* Message */}
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mt-3">
          Oops! Page Not Found
        </h2>

        <p className="text-gray-500 mt-4 leading-relaxed max-w-md mx-auto">
          The page you're looking for doesn't exist, may have
          been moved, or the link might be incorrect.
          Don't worry, let's get you back on track.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row justify-center gap-3 mt-8">

          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 bg-blue-600 text-white px-6 py-3.5 rounded-xl font-semibold hover:bg-blue-700 transition shadow-sm"
          >
            <Home size={19} />
            Back to Home
            <ArrowRight size={17} />
          </Link>

          <Link
            to="/jobs"
            className="inline-flex items-center justify-center gap-2 border border-gray-300 bg-white text-gray-700 px-6 py-3.5 rounded-xl font-semibold hover:bg-gray-100 transition"
          >
            <Search size={19} />
            Explore Jobs
          </Link>

        </div>

        {/* Footer Text */}
        <p className="text-sm text-gray-400 mt-10">
          Need help? Return to the JobConnect homepage.
        </p>

      </div>
    </div>
  );
};

export default NotFound;
