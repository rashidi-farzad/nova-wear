import api from "./api";

const authService = {
  // ثبت‌نام
  requestRegisterOtp: (data) => api.post("/auth/register/request-otp", data),

  verifyRegisterOtp: (data) => api.post("/auth/register/verify-otp", data),

  // ورود با رمز عبور
  loginWithPassword: (data) => api.post("/auth/login/password", data),

  // ورود با کد یک‌بارمصرف
  requestLoginOtp: (data) => api.post("/auth/login/request-otp", data),

  verifyLoginOtp: (data) => api.post("/auth/login/verify-otp", data),

  // تمدید توکن
  refreshToken: (config) => api.post("/auth/refresh", null, config),

  // خروج
  logout: () => api.post("/auth/logout"),

  // بازیابی رمز عبور
  requestPasswordResetOtp: (data) =>
    api.post("/auth/password/request-reset-otp", data),

  resetPassword: (data) => api.post("/auth/password/reset", data),

  // تغییر رمز عبور
  changePassword: (data) => api.patch("/auth/password/change", data),
};

export default authService;
