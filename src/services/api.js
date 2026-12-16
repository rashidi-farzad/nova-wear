import axios from "axios";

import useTokenStore from "../store/tokenStore";
import useAuthStore from "../store/authStore";
import tokenService from "./tokenService";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 15000,
  withCredentials: true,
});

// افزودن Access Token به درخواست‌ها
api.interceptors.request.use((config) => {
  const accessToken = useTokenStore.getState().accessToken;

  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }

  return config;
});

// پاک کردن اطلاعات نشست
const clearSession = () => {
  useTokenStore.getState().clearAccessToken();
  useAuthStore.getState().logout();
};

// مدیریت خطای 401 و تمدید خودکار Access Token
api.interceptors.response.use(
  (response) => response,

  async (error) => {
    const originalRequest = error.config;

    if (!originalRequest || error.response?.status !== 401) {
      return Promise.reject(error);
    }

    const authEndpoints = [
      "/auth/login/password",
      "/auth/login/request-otp",
      "/auth/login/verify-otp",
      "/auth/register/request-otp",
      "/auth/register/verify-otp",
      "/auth/password/request-reset-otp",
      "/auth/password/reset",
      "/auth/refresh",
      "/auth/logout",
    ];

    const isAuthEndpoint = authEndpoints.some((endpoint) =>
      originalRequest.url?.includes(endpoint),
    );

    if (isAuthEndpoint) {
      return Promise.reject(error);
    }

    const accessToken = useTokenStore.getState().accessToken;

    if (!accessToken) {
      return Promise.reject(error);
    }

    if (originalRequest._retry) {
      clearSession();
      return Promise.reject(error);
    }

    originalRequest._retry = true;

    try {
      const result = await tokenService.refreshAccessToken();

      originalRequest.headers = originalRequest.headers || {};
      originalRequest.headers.Authorization = `Bearer ${result.accessToken}`;

      return api(originalRequest);
    } catch (refreshError) {
      // فقط نامعتبر بودن Refresh Token باعث خروج کاربر می‌شود.
      if (refreshError.response?.status === 401) {
        clearSession();
      }

      return Promise.reject(refreshError);
    }
  },
);

export default api;
