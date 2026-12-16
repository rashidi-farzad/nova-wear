import { forwardRef } from "react";
import { AlertCircle } from "lucide-react";

const Textarea = forwardRef(function Textarea(
  { label, error, hint, className = "", id, rows = 4, ...props },
  ref,
) {
  const textareaId = id || props.name;

  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={textareaId}
          className="mb-2 block text-sm font-medium text-brand"
        >
          {label}
        </label>
      )}

      <textarea
        ref={ref}
        id={textareaId}
        rows={rows}
        aria-invalid={Boolean(error)}
        aria-describedby={
          error
            ? `${textareaId}-error`
            : hint
              ? `${textareaId}-hint`
              : undefined
        }
        className={`
          w-full resize-y rounded-xl border bg-white px-4 py-3
          text-sm text-brand outline-none transition
          placeholder:text-muted
          focus:border-brand focus:ring-2 focus:ring-brand/10
          ${error ? "border-red-500" : "border-border"}
          ${className}
        `}
        {...props}
      />

      {error && (
        <p
          id={`${textareaId}-error`}
          className="mt-2 flex items-center gap-1 text-xs text-red-600"
        >
          <AlertCircle size={14} />
          {error}
        </p>
      )}

      {!error && hint && (
        <p id={`${textareaId}-hint`} className="mt-2 text-xs text-muted">
          {hint}
        </p>
      )}
    </div>
  );
});

export default Textarea;
