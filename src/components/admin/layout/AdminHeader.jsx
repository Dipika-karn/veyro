
"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  FaBars,
  FaUserCircle,
  FaUser,
  FaCog,
  FaSignOutAlt,
  FaChevronDown,
} from "react-icons/fa";

// Page titles and descriptions
const pageDetails = {
  "/admin/dashboard": {
    title: "Dashboard",
    description: "Overview of your VEYRO workspace.",
  },
  "/admin/dashboard/inquiries": {
    title: "Inquiries",
    description: "Manage and respond to client inquiries.",
  },
  "/admin/dashboard/portfolio": {
    title: "Portfolio Management",
    description: "Manage your published projects and showcase.",
  },
  "/admin/dashboard/services": {
    title: "Services Management",
    description: "Manage the services offered by VEYRO.",
  },
  "/admin/dashboard/packages": {
    title: "Packages Management",
    description: "Manage your editing packages and pricing.",
  },
  "/admin/dashboard/content": {
    title: "Website Content",
    description: "Manage the content displayed on your website.",
  },
  "/admin/dashboard/settings": {
    title: "Settings",
    description: "Manage your admin workspace settings.",
  },
};

export default function AdminHeader({ onMenuClick }) {
  const pathname = usePathname();

  // Profile dropdown state
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  // Reference to the profile dropdown container
  const profileRef = useRef(null);

  // Get current page information
  const currentPage = pageDetails[pathname] || {
    title: "Admin Dashboard",
    description: "Manage your VEYRO workspace.",
  };

  // Close dropdown when clicking outside or pressing Escape
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        profileRef.current &&
        !profileRef.current.contains(event.target)
      ) {
        setIsProfileOpen(false);
      }
    };

    const handleEscapeKey = (event) => {
      if (event.key === "Escape") {
        setIsProfileOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscapeKey);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscapeKey);
    };
  }, []);

  // Close dropdown when route changes
  useEffect(() => {
    setIsProfileOpen(false);
  }, [pathname]);

  // Toggle profile dropdown
  const handleProfileToggle = () => {
    setIsProfileOpen((prevState) => !prevState);
  };

  return (
    <header className="sticky top-0 z-30 w-full bg-[#020A14] border-b border-white/10">

      <div className="flex items-center justify-between px-4 sm:px-6 lg:px-8 py-3">

        {/* Left Section */}
        <div className="flex items-center gap-4">

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={onMenuClick}
            aria-label="Open navigation menu"
            className="lg:hidden w-10 h-10 flex items-center justify-center rounded-lg text-gray-300 hover:text-white hover:bg-white/5 transition-colors"
          >
            <FaBars className="text-lg" />
          </button>

          {/* Page Information */}
          <div>
            <h1 className="text-lg sm:text-xl font-semibold text-white">
              {currentPage.title}
            </h1>

            <p className="hidden sm:block text-xs text-gray-400 mt-1">
              {currentPage.description}
            </p>
          </div>

        </div>

        {/* Right Section */}
        <div className="relative" ref={profileRef}>

          {/* Admin Profile Button */}
          <button
            type="button"
            onClick={handleProfileToggle}
            aria-expanded={isProfileOpen}
            aria-haspopup="menu"
            aria-label="Open admin profile menu"
            className="flex items-center gap-2 sm:gap-3 px-2 py-2 rounded-lg hover:bg-white/5 transition-colors"
          >

            {/* Avatar */}
            <div className="w-9 h-9 rounded-full bg-[#00B4FF]/10 border border-[#00B4FF]/20 flex items-center justify-center">
              <FaUserCircle className="text-xl text-[#00B4FF]" />
            </div>

            {/* Admin Details */}
            <div className="hidden sm:block text-left">
              <p className="text-sm font-medium text-white">
                Admin
              </p>

              <p className="text-xs text-gray-400">
                Administrator
              </p>
            </div>

            {/* Dropdown Arrow */}
            <FaChevronDown
              className={`hidden sm:block text-xs text-gray-400 transition-transform duration-200 ${
                isProfileOpen ? "rotate-180" : ""
              }`}
            />

          </button>

          {/* Profile Dropdown */}
          {isProfileOpen && (
            <div
              role="menu"
              className="absolute right-0 top-full mt-2 w-52 max-w-[calc(100vw-2rem)] bg-[#061A2F] border border-white/10 rounded-xl shadow-xl overflow-hidden"
            >

              {/* Profile Information */}
              <div className="px-4 py-3 border-b border-white/10">
                <p className="text-sm font-medium text-white">
                  Admin
                </p>

                <p className="text-xs text-gray-400 mt-1">
                  Administrator
                </p>
              </div>

              {/* Dropdown Links */}
              <div className="p-2">

                <Link
                  href="/admin/dashboard/settings"
                  role="menuitem"
                  onClick={() => setIsProfileOpen(false)}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-gray-300 hover:text-white hover:bg-white/5 transition-colors"
                >
                  <FaUser className="text-sm" />
                  My Profile
                </Link>

                <Link
                  href="/admin/dashboard/settings"
                  role="menuitem"
                  onClick={() => setIsProfileOpen(false)}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-gray-300 hover:text-white hover:bg-white/5 transition-colors"
                >
                  <FaCog className="text-sm" />
                  Settings
                </Link>

              </div>

              {/* Logout Placeholder */}
              <div className="p-2 border-t border-white/10">
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setIsProfileOpen(false);
                    alert(
                      "Logout functionality will be connected with authentication later."
                    );
                  }}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-red-400 hover:bg-red-400/10 transition-colors"
                >
                  <FaSignOutAlt className="text-sm" />
                  Logout
                </button>
              </div>

            </div>
          )}

        </div>

      </div>

    </header>
  );
}
