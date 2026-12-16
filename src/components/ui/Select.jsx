import { forwardRef } from "react";
import { ChevronDown, AlertCircle } from "lucide-react";

const Select = forwardRef(function Select(
  {
    label,
    error,
    options = [],
    placeholder = "انتخاب کنید",
    className = "",
    id,
    ...props
  },
  ref,
) {
  const selectId = id || props.name;

  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={selectId}
          className="mb-2 block text-sm font-medium text-brand"
        >
          {label}
        </label>
      )}

      <div className="relative">
        <select
          ref={ref}
          id={selectId}
          defaultValue=""
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${selectId}-error` : undefined}
          className={`
            w-full appearance-none rounded-xl border bg-white
            px-4 py-3 pl-10 text-sm text-brand outline-none
            transition focus:border-brand focus:ring-2
            focus:ring-brand/10
            ${error ? "border-red-500" : "border-border"}
            ${className}
          `}
          {...props}
        >
          <option value="" disabled>
            {placeholder}
          </option>

          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>

        <ChevronDown
          size={18}
          className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted"
        />
      </div>

      {error && (
        <p
          id={`${selectId}-error`}
          className="mt-2 flex items-center gap-1 text-xs text-red-600"
        >
          <AlertCircle size={14} />
          {error}
        </p>
      )}
    </div>
  );
});

export default Select;
