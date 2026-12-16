import { Navigate, useLocation } from "react-router";

import useAuthStore from "../../store/authStore";

function ProtectedRoute({ children, allowedRoles }) {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  const user = useAuthStore((state) => state.user);

  const location = useLocation();

  // اگر کاربر وارد نشده باشد، انتقال به صفحه ورود
  if (!isAuthenticated || !user) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  // بررسی نقش کاربر، در صورت تعیین نقش مجاز
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/" replace />;
  }

  return children;
}

export default ProtectedRoute;
