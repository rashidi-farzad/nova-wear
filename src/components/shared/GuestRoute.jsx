import { Navigate } from "react-router";

import useAuthStore from "../../store/authStore";

function GuestRoute({ children }) {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  if (isAuthenticated) {
    return <Navigate to="/profile" replace />;
  }

  return children;
}

export default GuestRoute;
