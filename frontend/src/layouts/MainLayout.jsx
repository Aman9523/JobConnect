
import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";

const MainLayout = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <main>
        <Outlet />
      </main>

      <footer className="bg-gray-900 text-gray-300 py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p>
            © {new Date().getFullYear()} JobConnect. All rights reserved.
          </p>
          <p className="text-sm mt-2">
            Connecting talent with opportunity.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default MainLayout;
