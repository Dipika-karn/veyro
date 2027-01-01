
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  FaTimes,
  FaTachometerAlt,
  FaInbox,
  FaFolder,
  FaBriefcase,
  FaBox,
  FaFileAlt,
  FaCog,
  FaSignOutAlt,
} from "react-icons/fa";

// Mobile navigation links
const navigationLinks = [
  {
    name: "Dashboard",
    href: "/admin/dashboard",
    icon: FaTachometerAlt,
  },
  {
    name: "Inquiries",
    href: "/admin/dashboard/inquiries",
    icon: FaInbox,
  },
  {
    name: "Portfolio",
    href: "/admin/dashboard/portfolio",
    icon: FaFolder,
  },
  {
    name: "Services",
    href: "/admin/dashboard/services",
    icon: FaBriefcase,
  },
  {
    name: "Packages",
    href: "/admin/dashboard/packages",
    icon: FaBox,
  },
  {
    name: "Website Content",
    href: "/admin/dashboard/content",
    icon: FaFileAlt,
  },
  {
    name: "Settings",
    href: "/admin/dashboard/settings",
    icon: FaCog,
  },
];

export default function AdminMobileNav({ isOpen, onClose }) {
  const pathname = usePathname();

  return (
    <>
      {/* Background Overlay */}
      <div
        onClick={onClose}
        className={`
          fixed inset-0 z-40 bg-black/60 backdrop-blur-sm
          transition-opacity duration-300 lg:hidden
          ${
            isOpen
              ? "opacity-100 visible"
              : "opacity-0 invisible pointer-events-none"
          }
        `}
      />

      {/* Mobile Navigation Drawer */}
      <aside
        className={`
          fixed top-0 left-0 z-50 h-screen w-72 max-w-[85vw]
          flex flex-col bg-[#020A14]
          border-r border-white/10
          transition-transform duration-300 ease-in-out
          lg:hidden
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >

        {/* Header / Logo */}
        <div className="flex items-center justify-between px-6 py-6 border-b border-white/10">

          <div>
            <Link href="/admin/dashboard" onClick={onClose}>
              <h1 className="text-2xl font-bold tracking-wider text-white">
                VEYRO<span className="text-[#00B4FF]">.</span>
              </h1>
            </Link>

            <p className="text-xs tracking-[3px] text-gray-500 mt-1">
              ADMIN PANEL
            </p>
          </div>

          {/* Close Button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="w-9 h-9 flex items-center justify-center rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
          >
            <FaTimes className="text-lg" />
          </button>

        </div>

        {/* Navigation Links */}
        <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">

          <p className="text-[11px] uppercase tracking-widest text-gray-500 px-3 mb-4">
            Main Menu
          </p>

          {navigationLinks.map((item) => {
            const Icon = item.icon;

            // Check active route
            const isActive =
              pathname === item.href ||
              (item.href !== "/admin/dashboard" &&
                pathname.startsWith(item.href + "/"));

            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={onClose}
                className={`
                  flex items-center gap-3 px-3 py-3 rounded-lg
                  text-sm font-medium transition-all duration-200
                  ${
                    isActive
                      ? "bg-[#00B4FF]/10 text-[#00B4FF] border border-[#00B4FF]/20"
                      : "text-gray-400 hover:text-white hover:bg-white/5"
                  }
                `}
              >
                <Icon className="text-lg shrink-0" />

                <span>{item.name}</span>

                {/* Active Route Indicator */}
                {isActive && (
                  <span className="ml-auto w-1.5 h-1.5 rounded-full bg-[#00B4FF]" />
                )}
              </Link>
            );
          })}

        </nav>

        {/* Bottom Section */}
        <div className="p-4 border-t border-white/10">

          {/* Admin Profile */}
          <div className="flex items-center gap-3 px-3 py-3 mb-3">

            <div className="w-9 h-9 rounded-full bg-[#00B4FF]/15 flex items-center justify-center">
              <span className="text-sm font-semibold text-[#00B4FF]">
                A
              </span>
            </div>

            <div>
              <p className="text-sm font-medium text-white">
                Admin
              </p>

              <p className="text-xs text-gray-500">
                Administrator
              </p>
            </div>

          </div>

          {/* Logout Placeholder */}
          <button
            type="button"
            onClick={() => {
              alert("Logout functionality will be connected with authentication later.");
              onClose();
            }}
            className="w-full flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-medium text-gray-400 hover:text-red-400 hover:bg-red-400/10 transition-all duration-200"
          >
            <FaSignOutAlt className="text-lg" />
            <span>Logout</span>
          </button>

        </div>

      </aside>
    </>
  );
}
