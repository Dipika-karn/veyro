
const variants = {
  primary:
    "bg-[#00B4FF] text-white hover:bg-[#0096D6]",
  secondary:
    "bg-[#1F2937] text-white hover:bg-[#374151]",
  danger:
    "bg-red-600 text-white hover:bg-red-700",
  outline:
    "border border-white/15 text-gray-300 hover:bg-white/5",
};

const sizes = {
  sm: "px-3 py-2 text-sm",
  md: "px-4 py-2.5 text-sm",
  lg: "px-6 py-3 text-base",
};

export default function AdminButton({
  children,
  variant = "primary",
  size = "md",
  loading = false,
  disabled = false,
  type = "button",
  className = "",
  ...props
}) {
  const isDisabled = disabled || loading;

  return (
    <button
      type={type}
      disabled={isDisabled}
      className={`
        inline-flex items-center justify-center gap-2
        rounded-lg font-medium
        transition-colors duration-200
        focus:outline-none focus:ring-2
        focus:ring-[#00B4FF]/50
        disabled:cursor-not-allowed
        disabled:opacity-50
        ${variants[variant] || variants.primary}
        ${sizes[size] || sizes.md}
        ${className}
      `}
      {...props}
    >
      {loading ? "Please wait..." : children}
    </button>
  );
}
