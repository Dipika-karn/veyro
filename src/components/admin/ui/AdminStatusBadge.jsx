
const statusStyles = {
  new: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  pending: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
  "in-progress": "bg-purple-500/10 text-purple-400 border-purple-500/20",
  contacted: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
  resolved: "bg-green-500/10 text-green-400 border-green-500/20",
  published: "bg-green-500/10 text-green-400 border-green-500/20",
  draft: "bg-gray-500/10 text-gray-400 border-gray-500/20",
  active: "bg-green-500/10 text-green-400 border-green-500/20",
  inactive: "bg-red-500/10 text-red-400 border-red-500/20",
  cancelled: "bg-red-500/10 text-red-400 border-red-500/20",
};

export default function AdminStatusBadge({
  status = "unknown",
  className = "",
}) {
  const normalizedStatus = String(status).toLowerCase();

  const styles =
    statusStyles[normalizedStatus] ||
    "bg-gray-500/10 text-gray-400 border-gray-500/20";

  // Convert "in-progress" into "In Progress"
  const label = normalizedStatus
    .replaceAll("-", " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());

  return (
    <span
      className={`
        inline-flex items-center gap-1.5
        whitespace-nowrap rounded-full border
        px-2.5 py-1 text-xs font-medium
        ${styles}
        ${className}
      `}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {label}
    </span>
  );
}
