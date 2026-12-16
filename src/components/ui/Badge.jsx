const variants = {
  default: "bg-cream-dark text-brand",
  success: "bg-green-100 text-green-700",
  danger: "bg-red-100 text-red-700",
  dark: "bg-brand text-white",
  discount: "bg-red-600 text-white",
};

function Badge({ children, variant = "default", className = "" }) {
  return (
    <span
      className={`
        inline-flex items-center rounded-full px-3 py-1
        text-xs font-medium
        ${variants[variant]}
        ${className}
      `}
    >
      {children}
    </span>
  );
}

export default Badge;
