function Skeleton({ variant = "text", width, height, className = "" }) {
  const variants = {
    text: "rounded-md",
    rectangle: "rounded-xl",
    circle: "rounded-full",
  };

  return (
    <div
      aria-hidden="true"
      className={`
        animate-pulse bg-cream-dark
        ${variants[variant]}
        ${className}
      `}
      style={{
        width: width || "100%",
        height: height || (variant === "text" ? "16px" : "100px"),
      }}
    />
  );
}

export default Skeleton;
