
"use client";

import { useState } from "react";

import AdminSidebar from "./AdminSidebar";
import AdminHeader from "./AdminHeader";
import AdminMobileNav from "./AdminMobileNav";

export default function AdminLayout({ children }) {
  // Controls mobile navigation visibility
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);

  // Open mobile navigation
  const handleOpenMenu = () => {
    setIsMobileNavOpen(true);
  };

  // Close mobile navigation
  const handleCloseMenu = () => {
    setIsMobileNavOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#020A14] text-white flex">

      {/* Desktop Sidebar */}
      <AdminSidebar />

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 py-3.5">

        {/* Dashboard Header */}
        <AdminHeader onMenuClick={handleOpenMenu} />

        {/* Current Dashboard Page */}
        <main className="px-4 pt-4 pb-8 sm:px-6 sm:pt-5 lg:px-8 lg:pt-5">
          {children}
        </main>

      </div>

      {/* Mobile Navigation */}
      <AdminMobileNav
        isOpen={isMobileNavOpen}
        onClose={handleCloseMenu}
      />

    </div>
  );
}
