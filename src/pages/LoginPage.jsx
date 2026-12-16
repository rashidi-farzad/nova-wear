import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router";
import { UserRound, Phone, ArrowRight } from "lucide-react";

import Input from "../components/ui/Input";
import Button from "../components/ui/Button";

import authService from "../services/authService";
import { getApiError } from "../utils/apiError";
import useTokenStore from "../store/tokenStore";
import useAuthStore from "../store/authStore";

function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();

  const setAccessToken = useTokenStore((state) => state.setAccessToken);
  const login = useAuthStore((state) => state.login);

  const redirectTo = location.state?.from?.pathname || "/profile";

  const [loginMethod, setLoginMethod] = useState("password");
  const [otpRequested, setOtpRequested] = useState(false);

  const [formData, setFormData] = useState({
    phone: "",
    password: "",
    otp: "",
  });

  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
  };

  const handleMethodChange = (method) => {
    if (isLoading) return;

    setLoginMethod(method);
    setOtpRequested(false);
    setError("");
  };

  // اعتبارسنجی شماره موبایل
  const isValidPhone = () => {
    if (!/^09\d{9}$/.test(formData.phone)) {
      setError("شماره موبایل باید ۱۱ رقم و با 09 شروع شود.");
      return false;
    }

    return true;
  };

  // ذخیره اطلاعات کاربر و توکن پس از ورود موفق
  const completeLogin = (result) => {
    if (!result?.accessToken) {
      throw new Error("توکن ورود در پاسخ سرور دریافت نشد.");
    }

    if (!result?.user) {
      throw new Error("اطلاعات کاربر در پاسخ سرور دریافت نشد.");
    }

    const user = result.user;

    setAccessToken(result.accessToken);

    login({
      id: user.id,
      phone: user.phone || formData.phone,
      firstName: user.firstName || user.first_name || "",
      lastName: user.lastName || user.last_name || "",
      role: user.role,
    });

    navigate(redirectTo, { replace: true });
  };

  // ورود با رمز عبور
  const handlePasswordLogin = async (event) => {
    event.preventDefault();

    if (!isValidPhone()) return;

    if (!formData.password) {
      setError("رمز عبور را وارد کنید.");
      return;
    }

    setError("");
    setIsLoading(true);

    try {
      const response = await authService.loginWithPassword({
        phone: formData.phone,
        password: formData.password,
      });

      completeLogin(response.data?.data);
    } catch (error) {
      setError(getApiError(error).message);
    } finally {
      setIsLoading(false);
    }
  };

  // درخواست کد یکبارمصرف
  const handleRequestOtp = async (event) => {
    event.preventDefault();

    if (!isValidPhone()) return;

    setError("");
    setIsLoading(true);

    try {
      await authService.requestLoginOtp({
        phone: formData.phone,
      });

      setOtpRequested(true);
    } catch (error) {
      setError(getApiError(error).message);
    } finally {
      setIsLoading(false);
    }
  };

  // تأیید کد یکبارمصرف
  const handleVerifyOtp = async (event) => {
    event.preventDefault();

    if (!isValidPhone()) return;

    if (!/^\d{6}$/.test(formData.otp)) {
      setError("کد تأیید باید ۶ رقم باشد.");
      return;
    }

    setError("");
    setIsLoading(true);

    try {
      const response = await authService.verifyLoginOtp({
        phone: formData.phone,
        otp: formData.otp,
      });

      completeLogin(response.data?.data);
    } catch (error) {
      setError(getApiError(error).message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleChangePhone = () => {
    setOtpRequested(false);

    setFormData((previous) => ({
      ...previous,
      otp: "",
    }));

    setError("");
  };

  return (
    <main className="py-12 sm:py-20">
      <div className="mx-auto max-w-lg px-4">
        <div className="rounded-2xl border border-border bg-white p-6 sm:p-8">
          <div className="mb-8 text-center">
            <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-full bg-cream">
              {loginMethod === "password" ? (
                <UserRound size={26} />
              ) : (
                <Phone size={26} />
              )}
            </div>

            <h1 className="text-2xl font-bold">ورود به حساب کاربری</h1>

            <p className="mt-2 text-sm text-muted">
              برای ادامه وارد حساب کاربری خود شوید.
            </p>
          </div>

          <div className="mb-6 grid grid-cols-2 rounded-xl bg-cream p-1">
            <button
              type="button"
              disabled={isLoading}
              onClick={() => handleMethodChange("password")}
              className={`rounded-lg py-3 text-sm font-medium transition disabled:cursor-not-allowed disabled:opacity-50 ${
                loginMethod === "password"
                  ? "bg-white text-brand shadow-sm"
                  : "text-muted"
              }`}
            >
              رمز عبور
            </button>

            <button
              type="button"
              disabled={isLoading}
              onClick={() => handleMethodChange("otp")}
              className={`rounded-lg py-3 text-sm font-medium transition disabled:cursor-not-allowed disabled:opacity-50 ${
                loginMethod === "otp"
                  ? "bg-white text-brand shadow-sm"
                  : "text-muted"
              }`}
            >
              کد یکبار مصرف
            </button>
          </div>

          {loginMethod === "password" ? (
            <form onSubmit={handlePasswordLogin} className="space-y-5">
              <Input
                label="شماره موبایل"
                name="phone"
                type="tel"
                placeholder="09123456789"
                value={formData.phone}
                onChange={handleChange}
                required
              />

              <Input
                label="رمز عبور"
                name="password"
                type="password"
                placeholder="رمز عبور خود را وارد کنید"
                value={formData.password}
                onChange={handleChange}
                required
              />

              <div className="text-left">
                <Link
                  to="/forgot-password"
                  className="text-sm font-medium text-brand hover:underline"
                >
                  رمز عبور را فراموش کرده‌اید؟
                </Link>
              </div>

              {error && (
                <p className="text-sm leading-6 text-red-600">{error}</p>
              )}

              <Button type="submit" block disabled={isLoading}>
                {isLoading ? "در حال ورود..." : "ورود به حساب کاربری"}
              </Button>
            </form>
          ) : (
            <form
              onSubmit={otpRequested ? handleVerifyOtp : handleRequestOtp}
              className="space-y-5"
            >
              {!otpRequested ? (
                <Input
                  label="شماره موبایل"
                  name="phone"
                  type="tel"
                  placeholder="09123456789"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              ) : (
                <>
                  <p className="text-sm leading-7 text-muted">
                    کد تأیید ارسال‌شده به شماره {formData.phone} را وارد کنید.
                  </p>

                  <Input
                    label="کد تأیید"
                    name="otp"
                    type="text"
                    placeholder="کد ۶ رقمی"
                    value={formData.otp}
                    onChange={(event) => {
                      setFormData((previous) => ({
                        ...previous,
                        otp: event.target.value.replace(/\D/g, "").slice(0, 6),
                      }));

                      setError("");
                    }}
                    required
                  />
                </>
              )}

              {error && (
                <p className="text-sm leading-6 text-red-600">{error}</p>
              )}

              <Button type="submit" block disabled={isLoading}>
                {isLoading
                  ? "لطفاً صبر کنید..."
                  : otpRequested
                    ? "تأیید کد و ورود"
                    : "دریافت کد تأیید"}
              </Button>

              {otpRequested && (
                <Button
                  type="button"
                  variant="ghost"
                  block
                  onClick={handleChangePhone}
                  disabled={isLoading}
                >
                  <ArrowRight size={16} className="ml-2 inline" />
                  تغییر شماره موبایل
                </Button>
              )}
            </form>
          )}

          <div className="mt-8 border-t border-border pt-6 text-center">
            <p className="text-sm text-muted">
              هنوز حساب کاربری ندارید؟
              <Link
                to="/register"
                className="mr-2 font-semibold text-brand hover:underline"
              >
                ثبت‌نام کنید
              </Link>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}

export default LoginPage;
