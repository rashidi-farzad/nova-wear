import { useEffect, useState } from "react";

import tokenService from "../services/tokenService";
import useTokenStore from "../store/tokenStore";
import useAuthStore from "../store/authStore";

function AuthInitializer({ children }) {
  const [isReady, setIsReady] = useState(false);

  const clearAccessToken = useTokenStore((state) => state.clearAccessToken);

  const login = useAuthStore((state) => state.login);
  const logout = useAuthStore((state) => state.logout);

  useEffect(() => {
    let isActive = true;

    const restoreSession = async () => {
      try {
        const result = await tokenService.refreshAccessToken();

        if (!isActive) return;

        if (!result?.accessToken || !result?.user) {
          clearAccessToken();
          logout();
          return;
        }

        const user = result.user;

        login({
          id: user.id,
          phone: user.phone || "",
          firstName: user.first_name || "",
          lastName: user.last_name || "",
          role: user.role,
        });
      } catch (error) {
        if (!isActive) return;

        // فقط اگر Refresh Token نامعتبر باشد، نشست را پاک می‌کنیم.
        if (error.response?.status === 401) {
          clearAccessToken();
          logout();
        }

        // خطای شبکه یا سرور باعث خروج اجباری کاربر نمی‌شود.
      } finally {
        if (isActive) {
          setIsReady(true);
        }
      }
    };

    restoreSession();

    return () => {
      isActive = false;
    };
  }, [clearAccessToken, login, logout]);

  if (!isReady) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-sm text-muted">در حال بررسی وضعیت ورود...</p>
      </div>
    );
  }

  return children;
}

export default AuthInitializer;
