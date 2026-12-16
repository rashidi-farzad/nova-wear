import { forwardRef } from "react";
import { AlertCircle } from "lucide-react";

const Input = forwardRef(function Input(
  { label, error, hint, className = "", id, type = "text", ...props },
  ref,
) {
  const inputId = id || props.name;

  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={inputId}
          className="mb-2 block text-sm font-medium text-brand"
        >
          {label}
        </label>
      )}

      <input
        ref={ref}
        id={inputId}
        type={type}
        aria-invalid={Boolean(error)}
        aria-describedby={
          error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined
        }
        className={`
          w-full rounded-xl border bg-white px-4 py-3
          text-sm text-brand outline-none transition
          placeholder:text-muted
          focus:border-brand focus:ring-2 focus:ring-brand/10
          disabled:cursor-not-allowed disabled:bg-cream-dark
          ${error ? "border-red-500" : "border-border"}
          ${className}
        `}
        {...props}
      />

      {error && (
        <p
          id={`${inputId}-error`}
          className="mt-2 flex items-center gap-1 text-xs text-red-600"
        >
          <AlertCircle size={14} />
          {error}
        </p>
      )}

      {!error && hint && (
        <p id={`${inputId}-hint`} className="mt-2 text-xs text-muted">
          {hint}
        </p>
      )}
    </div>
  );
});

export default Input;
