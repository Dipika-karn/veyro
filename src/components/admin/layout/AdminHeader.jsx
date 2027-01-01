
"use client";

import { usePathname } from "next/navigation";
import { FaBars, FaUserCircle } from "react-icons/fa";

// Dashboard page titles
const pageTitles = {
  "/admin/dashboard": "Dashboard",
  "/admin/dashboard/inquiries": "Inquiries",
  "/admin/dashboard/portfolio": "Portfolio Management",
  "/admin/dashboard/services": "Services Management",
  "/admin/dashboard/packages": "Packages Management",
  "/admin/dashboard/content": "Website Content",
  "/admin/dashboard/settings": "Settings",
};

export default function AdminHeader({ onMenuClick }) {
  const pathname = usePathname();

  // Get the title for the current page
  const pageTitle = pageTitles[pathname] || "Admin Dashboard";

  return (
    <header className="sticky top-0 z-30 w-full bg-[#061A2F] border-b border-white/10">

      <div className="flex items-center justify-between px-4 sm:px-6 lg:px-8 py-4">

        {/* Left Section */}
        <div className="flex items-center gap-4">

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={onMenuClick}
            aria-label="Open navigation menu"
            className="lg:hidden flex items-center justify-center w-10 h-10 rounded-lg text-gray-300 hover:text-white hover:bg-white/10 transition-colors"
          >
            <FaBars className="text-xl" />
          </button>

          {/* Page Title */}
          <div>
            <h1 className="text-lg sm:text-xl font-semibold text-white">
              {pageTitle}
            </h1>

            <p className="hidden sm:block text-xs text-gray-400 mt-1">
              Manage your VEYRO workspace
            </p>
          </div>

        </div>

        {/* Right Section */}
        <div className="flex items-center gap-3">

          {/* Admin Profile */}
          <div className="flex items-center gap-2 sm:gap-3">

            <div className="hidden sm:block text-right">
              <p className="text-sm font-medium text-white">
                Admin
              </p>

              <p className="text-xs text-gray-400">
                Administrator
              </p>
            </div>

            {/* Profile Icon */}
            <div className="w-10 h-10 rounded-full bg-[#00B4FF]/10 border border-[#00B4FF]/20 flex items-center justify-center">
              <FaUserCircle className="text-xl text-[#00B4FF]" />
            </div>

          </div>

        </div>

      </div>

    </header>
  );
}
