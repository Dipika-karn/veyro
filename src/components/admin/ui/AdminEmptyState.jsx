
import { FaInbox } from "react-icons/fa";
import AdminButton from "./AdminButton";

export default function AdminEmptyState({
  title = "Nothing here yet",
  description = "There is no data to display right now.",
  icon,
  actionLabel,
  onAction,
  className = "",
}) {
  return (
    <div
      className={`
        flex min-h-[260px] flex-col
        items-center justify-center
        rounded-xl border border-dashed
        border-white/10 bg-[#061A2F]/50
        px-5 py-10 text-center
        ${className}
      `}
    >
      {/* Icon */}
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#00B4FF]/10 text-[#00B4FF]">
        {icon || <FaInbox className="text-2xl" />}
      </div>

      {/* Title */}
      <h3 className="text-base font-semibold text-white">
        {title}
      </h3>

      {/* Description */}
      <p className="mt-2 max-w-sm text-sm leading-relaxed text-gray-400">
        {description}
      </p>

      {/* Optional action button */}
      {actionLabel && onAction && (
        <AdminButton
          onClick={onAction}
          className="mt-5"
        >
          {actionLabel}
        </AdminButton>
      )}
    </div>
  );
}
