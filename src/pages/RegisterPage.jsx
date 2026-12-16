import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router";
import { UserRound, Phone, ArrowRight } from "lucide-react";

import Input from "../components/ui/Input";
import Button from "../components/ui/Button";

import authService from "../services/authService";
import { getApiError } from "../utils/apiError";
import useTokenStore from "../store/tokenStore";
import useAuthStore from "../store/authStore";

function RegisterPage() {
  const navigate = useNavigate();
  const location = useLocation();

  const setAccessToken = useTokenStore((state) => state.setAccessToken);
  const login = useAuthStore((state) => state.login);

  const redirectTo = location.state?.from?.pathname || "/profile";

  const [step, setStep] = useState("register");

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const [otp, setOtp] = useState("");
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

  // اعتبارسنجی اطلاعات ثبت‌نام
  const validateRegisterForm = () => {
    if (!formData.firstName.trim()) {
      setError("لطفاً نام خود را وارد کنید.");
      return false;
    }

    if (!formData.lastName.trim()) {
      setError("لطفاً نام خانوادگی خود را وارد کنید.");
      return false;
    }

    if (!/^09\d{9}$/.test(formData.phone)) {
      setError("شماره موبایل باید ۱۱ رقم و با 09 شروع شود.");
      return false;
    }

    if (formData.password.length < 8) {
      setError("رمز عبور باید حداقل ۸ کاراکتر باشد.");
      return false;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("رمز عبور و تکرار آن یکسان نیستند.");
      return false;
    }

    return true;
  };

  // درخواست کد تأیید
  const handleRequestOtp = async (event) => {
    event.preventDefault();

    if (!validateRegisterForm()) return;

    setError("");
    setIsLoading(true);

    try {
      await authService.requestRegisterOtp({
        phone: formData.phone,
      });

      setStep("otp");
    } catch (error) {
      setError(getApiError(error).message);
    } finally {
      setIsLoading(false);
    }
  };

  // تأیید OTP و تکمیل ثبت‌نام
  const handleVerifyOtp = async (event) => {
    event.preventDefault();

    if (!/^\d{6}$/.test(otp)) {
      setError("کد تأیید باید ۶ رقم باشد.");
      return;
    }

    setError("");
    setIsLoading(true);

    try {
      const response = await authService.verifyRegisterOtp({
        phone: formData.phone,
        otp,
        password: formData.password,
        firstName: formData.firstName.trim(),
        lastName: formData.lastName.trim(),
      });

      const result = response.data?.data;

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
        firstName:
          user.firstName || user.first_name || formData.firstName.trim(),
        lastName: user.lastName || user.last_name || formData.lastName.trim(),
        role: user.role,
      });

      navigate(redirectTo, { replace: true });
    } catch (error) {
      setError(getApiError(error).message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleBack = () => {
    if (isLoading) return;

    setStep("register");
    setOtp("");
    setError("");
  };

  return (
    <main className="py-12 sm:py-20">
      <div className="mx-auto max-w-lg px-4">
        <div className="rounded-2xl border border-border bg-white p-6 sm:p-8">
          <div className="mb-8 text-center">
            <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-full bg-cream">
              {step === "register" ? (
                <UserRound size={26} />
              ) : (
                <Phone size={26} />
              )}
            </div>

            <h1 className="text-2xl font-bold">
              {step === "register" ? "ایجاد حساب کاربری" : "تأیید شماره موبایل"}
            </h1>

            <p className="mt-2 text-sm text-muted">
              {step === "register"
                ? "برای عضویت در NOVA Wear اطلاعات خود را وارد کنید."
                : `کد تأیید ارسال‌شده به شماره ${formData.phone} را وارد کنید.`}
            </p>
          </div>

          {step === "register" ? (
            <form onSubmit={handleRequestOtp} className="space-y-5">
              <Input
                label="نام"
                name="firstName"
                placeholder="نام خود را وارد کنید"
                value={formData.firstName}
                onChange={handleChange}
                required
              />

              <Input
                label="نام خانوادگی"
                name="lastName"
                placeholder="نام خانوادگی خود را وارد کنید"
                value={formData.lastName}
                onChange={handleChange}
                required
              />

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
                placeholder="حداقل ۸ کاراکتر"
                value={formData.password}
                onChange={handleChange}
                required
              />

              <Input
                label="تکرار رمز عبور"
                name="confirmPassword"
                type="password"
                placeholder="رمز عبور را دوباره وارد کنید"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
              />

              {error && (
                <p className="text-sm leading-6 text-red-600">{error}</p>
              )}

              <Button type="submit" block disabled={isLoading}>
                {isLoading ? "در حال ارسال..." : "دریافت کد تأیید"}
              </Button>
            </form>
          ) : (
            <form onSubmit={handleVerifyOtp} className="space-y-5">
              <Input
                label="کد تأیید"
                name="otp"
                type="text"
                placeholder="کد ۶ رقمی"
                value={otp}
                onChange={(event) => {
                  setOtp(event.target.value.replace(/\D/g, "").slice(0, 6));
                  setError("");
                }}
                inputMode="numeric"
                maxLength={6}
                required
              />

              {error && (
                <p className="text-sm leading-6 text-red-600">{error}</p>
              )}

              <Button type="submit" block disabled={isLoading}>
                {isLoading ? "در حال بررسی..." : "تأیید و ثبت‌نام"}
              </Button>

              <Button
                type="button"
                variant="ghost"
                block
                onClick={handleBack}
                disabled={isLoading}
              >
                <ArrowRight size={16} className="ml-2 inline" />
                بازگشت و ویرایش اطلاعات
              </Button>
            </form>
          )}

          <div className="mt-8 border-t border-border pt-6 text-center">
            <p className="text-sm text-muted">
              قبلاً حساب کاربری ساخته‌اید؟
              <Link
                to="/login"
                state={{ from: location.state?.from }}
                className="mr-2 font-semibold text-brand hover:underline"
              >
                ورود به حساب
              </Link>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}

export default RegisterPage;
