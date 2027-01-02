
import { FaExclamationCircle } from "react-icons/fa";

export default function AdminInput({
  label,
  name,
  type = "text",
  placeholder = "",
  value,
  onChange,
  required = false,
  disabled = false,
  readOnly = false,
  error = "",
  helperText = "",
  className = "",
  leftIcon,
  rightIcon,
  ...props
}) {
  return (
    <div className="w-full space-y-2">

      {/* Input label */}
      {label && (
        <label
          htmlFor={name}
          className="block text-sm font-medium text-gray-300"
        >
          {label}

          {required && (
            <span className="ml-1 text-red-400">*</span>
          )}
        </label>
      )}

      {/* Input wrapper */}
      <div className="relative">

        {/* Left icon */}
        {leftIcon && (
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
            {leftIcon}
          </span>
        )}

        {/* Input field */}
        <input
          id={name}
          name={name}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          required={required}
          disabled={disabled}
          readOnly={readOnly}
          aria-invalid={Boolean(error)}
          aria-describedby={
            error ? `${name}-error` : helperText ? `${name}-helper` : undefined
          }
          className={`
            w-full rounded-lg border bg-[#061A2F]
            px-4 py-3 text-sm text-white
            placeholder:text-gray-500
            outline-none transition-all duration-200

            ${leftIcon ? "pl-10" : ""}
            ${rightIcon ? "pr-10" : ""}

            ${
              error
                ? "border-red-500 focus:border-red-500"
                : "border-white/10 focus:border-[#00B4FF]"
            }

            focus:ring-2 focus:ring-[#00B4FF]/10

            disabled:cursor-not-allowed
            disabled:opacity-50
            read-only:cursor-default

            ${className}
          `}
          {...props}
        />

        {/* Right icon */}
        {rightIcon && (
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
            {rightIcon}
          </span>
        )}
      </div>

      {/* Error message */}
      {error && (
        <p
          id={`${name}-error`}
          className="flex items-center gap-1.5 text-xs text-red-400"
        >
          <FaExclamationCircle />
          {error}
        </p>
      )}

      {/* Helper text */}
      {!error && helperText && (
        <p
          id={`${name}-helper`}
          className="text-xs text-gray-500"
        >
          {helperText}
        </p>
      )}

    </div>
  );
}
