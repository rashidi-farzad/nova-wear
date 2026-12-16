import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { Phone, LockKeyhole, ArrowRight } from "lucide-react";

import Input from "../components/ui/Input";
import Button from "../components/ui/Button";

import authService from "../services/authService";
import { getApiError } from "../utils/apiError";

function ForgotPasswordPage() {
  const navigate = useNavigate();

  const [step, setStep] = useState("phone");

  const [formData, setFormData] = useState({
    phone: "",
    otp: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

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

  // درخواست کد بازیابی
  const handleRequestOtp = async (event) => {
    event.preventDefault();

    if (!isValidPhone()) return;

    setError("");
    setIsLoading(true);

    try {
      await authService.requestPasswordResetOtp({
        phone: formData.phone,
      });

      setStep("password");
    } catch (error) {
      setError(getApiError(error).message);
    } finally {
      setIsLoading(false);
    }
  };

  // ثبت رمز عبور جدید همراه با کد OTP
  const handleResetPassword = async (event) => {
    event.preventDefault();

    if (!isValidPhone()) return;

    if (!/^\d{6}$/.test(formData.otp)) {
      setError("کد تأیید باید ۶ رقم باشد.");
      return;
    }

    if (formData.password.length < 8) {
      setError("رمز عبور باید حداقل ۸ کاراکتر باشد.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("رمز عبور و تکرار آن یکسان نیستند.");
      return;
    }

    setError("");
    setIsLoading(true);

    try {
      await authService.resetPassword({
        phone: formData.phone,
        otp: formData.otp,
        newPassword: formData.password,
      });

      setSuccess(true);
    } catch (error) {
      setError(getApiError(error).message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleBack = () => {
    if (isLoading || success) return;

    setStep("phone");
    setError("");

    setFormData((previous) => ({
      ...previous,
      otp: "",
      password: "",
      confirmPassword: "",
    }));
  };

  const stepInfo = {
    phone: {
      title: "فراموشی رمز عبور",
      description: "شماره موبایل خود را وارد کنید.",
      icon: Phone,
    },
    password: {
      title: success ? "تغییر رمز عبور موفق" : "تعیین رمز عبور جدید",
      description: success
        ? "رمز عبور حساب کاربری شما با موفقیت تغییر کرد."
        : `کد تأیید ارسال‌شده به شماره ${formData.phone} را وارد کنید و رمز جدید خود را تعیین کنید.`,
      icon: LockKeyhole,
    },
  };

  const currentStep = stepInfo[step];
  const StepIcon = currentStep.icon;

  return (
    <main className="py-12 sm:py-20">
      <div className="mx-auto max-w-lg px-4">
        <div className="rounded-2xl border border-border bg-white p-6 sm:p-8">
          <div className="mb-8 text-center">
            <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-full bg-cream">
              <StepIcon size={26} />
            </div>

            <h1 className="text-2xl font-bold">{currentStep.title}</h1>

            <p className="mt-2 text-sm leading-7 text-muted">
              {currentStep.description}
            </p>
          </div>

          {step === "phone" && (
            <form onSubmit={handleRequestOtp} className="space-y-5">
              <Input
                label="شماره موبایل"
                name="phone"
                type="tel"
                placeholder="09123456789"
                value={formData.phone}
                onChange={handleChange}
                required
              />

              {error && (
                <p className="text-sm leading-7 text-red-600">{error}</p>
              )}

              <Button type="submit" block disabled={isLoading}>
                {isLoading ? "در حال ارسال..." : "دریافت کد تأیید"}
              </Button>
            </form>
          )}

          {step === "password" && (
            <div className="space-y-5">
              {!success ? (
                <form onSubmit={handleResetPassword} className="space-y-5">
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
                    inputMode="numeric"
                    maxLength={6}
                    required
                  />

                  <Input
                    label="رمز عبور جدید"
                    name="password"
                    type="password"
                    placeholder="حداقل ۸ کاراکتر"
                    value={formData.password}
                    onChange={handleChange}
                    required
                  />

                  <Input
                    label="تکرار رمز عبور جدید"
                    name="confirmPassword"
                    type="password"
                    placeholder="رمز عبور را دوباره وارد کنید"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required
                  />

                  {error && (
                    <p className="text-sm leading-7 text-red-600">{error}</p>
                  )}

                  <Button type="submit" block disabled={isLoading}>
                    {isLoading
                      ? "در حال تغییر رمز عبور..."
                      : "ثبت رمز عبور جدید"}
                  </Button>

                  <Button
                    type="button"
                    variant="ghost"
                    block
                    onClick={handleBack}
                    disabled={isLoading}
                  >
                    <ArrowRight size={16} className="ml-2 inline" />
                    تغییر شماره موبایل
                  </Button>
                </form>
              ) : (
                <>
                  <p className="rounded-xl border border-green-200 bg-green-50 p-4 text-sm leading-7 text-green-700">
                    رمز عبور شما با موفقیت تغییر کرد. اکنون می‌توانید با رمز
                    عبور جدید وارد حساب کاربری خود شوید.
                  </p>

                  <Button
                    block
                    onClick={() => navigate("/login", { replace: true })}
                  >
                    ورود به حساب کاربری
                  </Button>
                </>
              )}
            </div>
          )}

          <div className="mt-8 border-t border-border pt-6 text-center">
            <Link
              to="/login"
              className="text-sm font-semibold text-brand hover:underline"
            >
              بازگشت به صفحه ورود
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}

export default ForgotPasswordPage;
