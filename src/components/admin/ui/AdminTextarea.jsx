
import { FaExclamationCircle } from "react-icons/fa";

export default function AdminTextarea({
  label,
  name,
  placeholder = "",
  value,
  onChange,
  rows = 4,
  required = false,
  disabled = false,
  readOnly = false,
  error = "",
  helperText = "",
  maxLength,
  className = "",
  ...props
}) {
  return (
    <div className="w-full space-y-2">

      {/* Textarea label */}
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

      {/* Textarea field */}
      <textarea
        id={name}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        rows={rows}
        required={required}
        disabled={disabled}
        readOnly={readOnly}
        maxLength={maxLength}
        aria-invalid={Boolean(error)}
        aria-describedby={
          error
            ? `${name}-error`
            : helperText
              ? `${name}-helper`
              : undefined
        }
        className={`
          w-full resize-y rounded-lg border bg-[#061A2F]
          px-4 py-3 text-sm text-white
          placeholder:text-gray-500
          outline-none transition-all duration-200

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
