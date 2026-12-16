import { ArrowLeft } from "lucide-react";

function SectionHeading({
  title,
  description,
  actionText,
  onAction,
  className = "",
}) {
  return (
    <div className={`flex items-end justify-between gap-4 ${className}`}>
      <div>
        <h2 className="text-xl font-bold text-brand sm:text-2xl">{title}</h2>

        {description && (
          <p className="mt-2 text-sm text-muted">{description}</p>
        )}
      </div>

      {actionText && (
        <button
          type="button"
          onClick={onAction}
          className="flex shrink-0 items-center gap-2 text-sm font-medium text-brand transition hover:opacity-60"
        >
          {actionText}
          <ArrowLeft size={16} />
        </button>
      )}
    </div>
  );
}

export default SectionHeading;
