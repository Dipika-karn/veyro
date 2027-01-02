
export default function AdminLoader({
  size = "md",
  text = "Loading...",
  fullScreen = false,
  className = "",
}) {
  const sizes = {
    sm: "h-5 w-5 border-2",
    md: "h-8 w-8 border-[3px]",
    lg: "h-12 w-12 border-4",
  };

  return (
    <div
      role="status"
      aria-live="polite"
      className={`
        flex flex-col items-center justify-center gap-3
        ${fullScreen ? "min-h-screen bg-[#020A14]" : "py-10"}
        ${className}
      `}
    >
      {/* Loading spinner */}
      <div
        className={`
          animate-spin rounded-full
          border-solid border-white/10
          border-t-[#00B4FF]
          ${sizes[size] || sizes.md}
        `}
      />

      {/* Loading message */}
      {text && (
        <p className="text-sm text-gray-400">
          {text}
        </p>
      )}

      {/* Screen reader announcement */}
      <span className="sr-only">
        {text || "Loading"}
      </span>
    </div>
  );
}
