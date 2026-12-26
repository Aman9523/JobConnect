
import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  BriefcaseBusiness,
  Menu,
  X,
  LogOut,
  UserCircle
} from "lucide-react";

import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const handleLogout = () => {
    logout();
    closeMenu();
    navigate("/login");
  };

  const linkStyle = ({ isActive }) =>
    `block px-3 py-2 rounded-lg font-medium transition ${isActive
      ? "text-blue-600 bg-blue-50"
      : "text-gray-600 hover:text-blue-600 hover:bg-gray-50"
    }`;

  const dashboardPath =
    user?.role === "admin"
      ? "/admin/dashboard"
      : user?.role === "recruiter"
        ? "/recruiter/dashboard"
        : "/candidate/dashboard";

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="h-16 flex items-center justify-between">

          {/* Logo */}
          <Link
            to="/"
            onClick={closeMenu}
            className="flex items-center gap-2 text-blue-600"
          >
            <BriefcaseBusiness size={29} />

            <span className="text-xl font-bold text-gray-900">
              JobConnect
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-2">
            <NavLink to="/" className={linkStyle}>
              Home
            </NavLink>

            <NavLink to="/jobs" className={linkStyle}>
              Find Jobs
            </NavLink>

            {isAuthenticated ? (
              <>
                <NavLink to={dashboardPath} className={linkStyle}>
                  Dashboard
                </NavLink>

                {user?.role === "candidate" && (
                  <NavLink to="/candidate/profile" className={linkStyle}>
                    My Profile
                  </NavLink>
                )}

                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 ml-2 px-4 py-2 rounded-lg bg-red-50 text-red-600 font-semibold hover:bg-red-100 transition"
                >
                  <LogOut size={17} />
                  Logout
                </button>
              </>
            ) : (
              <>
                <NavLink to="/login" className={linkStyle}>
                  Login
                </NavLink>

                <Link
                  to="/register"
                  className="ml-2 bg-blue-600 text-white px-5 py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
                >
                  Register
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 rounded-lg text-gray-700 hover:bg-gray-100"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {menuOpen && (
          <div className="md:hidden border-t border-gray-100 py-4 space-y-2">

            <NavLink
              to="/"
              onClick={closeMenu}
              className={linkStyle}
            >
              Home
            </NavLink>

            <NavLink
              to="/jobs"
              onClick={closeMenu}
              className={linkStyle}
            >
              Find Jobs
            </NavLink>

            {isAuthenticated ? (
              <>
                <NavLink
                  to={dashboardPath}
                  onClick={closeMenu}
                  className={linkStyle}
                >
                  Dashboard
                </NavLink>

                {user?.role === "candidate" && (
                  <NavLink
                    to="/candidate/profile"
                    onClick={closeMenu}
                    className={linkStyle}
                  >
                    My Profile
                  </NavLink>
                )}

                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-2 px-3 py-3 rounded-lg text-red-600 font-semibold hover:bg-red-50"
                >
                  <LogOut size={18} />
                  Logout
                </button>
              </>
            ) : (
              <>
                <NavLink
                  to="/login"
                  onClick={closeMenu}
                  className={linkStyle}
                >
                  Login
                </NavLink>

                <Link
                  to="/register"
                  onClick={closeMenu}
                  className="block text-center bg-blue-600 text-white px-4 py-3 rounded-lg font-semibold hover:bg-blue-700"
                >
                  Register
                </Link>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
