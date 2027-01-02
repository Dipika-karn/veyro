

export default function DashboardPage() {


  return (
    <div className="space-y-8">

      {/* Welcome Section */}
      <div>
        <h2 className="text-2xl font-bold text-white">
          Welcome back, Admin!
        </h2>

        <p className="text-gray-400 mt-2">
          Here is what's happening with your VEYRO workspace.
        </p>
      </div>





      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

        {[
          {
            title: "Total Inquiries",
            value: "00",
            description: "All received inquiries",
          },
          {
            title: "Portfolio Projects",
            value: "00",
            description: "Published projects",
          },
          {
            title: "Active Services",
            value: "04",
            description: "Available services",
          },
          {
            title: "Packages",
            value: "04",
            description: "Available packages",
          },
        ].map((item) => (
          <div
            key={item.title}
            className="bg-[#061A2F] border border-white/10 rounded-xl p-6"
          >
            <p className="text-sm text-gray-400">
              {item.title}
            </p>

            <h3 className="text-3xl font-bold text-white mt-3">
              {item.value}
            </h3>

            <p className="text-xs text-gray-500 mt-2">
              {item.description}
            </p>
          </div>
        ))}

      </div>

      {/* Recent Inquiries Section */}
      <div className="bg-[#061A2F] border border-white/10 rounded-xl p-6">

        <h3 className="text-lg font-semibold text-white">
          Recent Inquiries
        </h3>

        <p className="text-sm text-gray-400 mt-2">
          New project inquiries will appear here once the backend is connected.
        </p>

        <div className="mt-6 border border-dashed border-white/10 rounded-lg p-10 text-center">
          <p className="text-gray-500 text-sm">
            No inquiries available yet.
          </p>
        </div>

      </div>

    </div>
  );
}
