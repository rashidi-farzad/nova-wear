import { X } from "lucide-react";
import { useState } from "react";

function AnnouncementBar() {
  const [isVisible, setIsVisible] = useState(
    () => localStorage.getItem("nova-announcement-dismissed") !== "true",
  );

  const handleClose = () => {
    localStorage.setItem("nova-announcement-dismissed", "true");
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="relative flex min-h-10 items-center justify-center bg-brand px-10 py-2 text-center text-xs text-white sm:text-sm">
      <p>ارسال رایگان برای سفارش‌های بالای ۳ میلیون تومان</p>

      <button
        type="button"
        onClick={handleClose}
        aria-label="بستن اطلاعیه"
        className="absolute left-3 top-1/2 -translate-y-1/2 rounded p-1 transition hover:bg-white/10"
      >
        <X size={15} />
      </button>
    </div>
  );
}

export default AnnouncementBar;
