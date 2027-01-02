
import { FaChevronDown, FaExclamationCircle } from "react-icons/fa";

export default function AdminSelect({
  label,
  name,
  value,
  onChange,
  options = [],
  placeholder = "Select an option",
  required = false,
  disabled = false,
  error = "",
  helperText = "",
  className = "",
  ...props
}) {
  return (
    <div className="w-full space-y-2">

      {/* Select label */}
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

      {/* Select wrapper */}
      <div className="relative">

        <select
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          required={required}
          disabled={disabled}
          aria-invalid={Boolean(error)}
          aria-describedby={
            error
              ? `${name}-error`
              : helperText
                ? `${name}-helper`
                : undefined
          }
          className={`
            w-full appearance-none rounded-lg border
            bg-[#061A2F] px-4 py-3 pr-10
            text-sm text-white
            outline-none transition-all duration-200

            ${
              error
                ? "border-red-500 focus:border-red-500"
                : "border-white/10 focus:border-[#00B4FF]"
            }

            focus:ring-2 focus:ring-[#00B4FF]/10

            disabled:cursor-not-allowed
            disabled:opacity-50

            ${className}
          `}
          {...props}
        >

          {/* Placeholder option */}
          <option value="" disabled>
            {placeholder}
          </option>

          {/* Dropdown options */}
          {options.map((option) => (
            <option
              key={option.value}
              value={option.value}
              className="bg-[#061A2F] text-white"
              disabled={option.disabled}
            >
              {option.label}
            </option>
          ))}

        </select>

        {/* Dropdown icon */}
        <FaChevronDown
          className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xs text-gray-400"
        />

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
