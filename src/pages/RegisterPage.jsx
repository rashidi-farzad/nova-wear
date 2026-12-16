import { useState } from "react";
import { Link } from "react-router";
import { UserRound, Phone, LockKeyhole, ArrowRight } from "lucide-react";

import Input from "../components/ui/Input";
import Button from "../components/ui/Button";

function RegisterPage() {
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

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
  };

  const handleRequestOtp = (event) => {
    event.preventDefault();

    if (formData.password.length < 8) {
      setError("رمز عبور باید حداقل ۸ کاراکتر باشد.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("رمز عبور و تکرار آن یکسان نیستند.");
      return;
    }

    setError("");
    setStep("otp");
  };

  const handleVerifyOtp = (event) => {
    event.preventDefault();

    if (!/^\d{6}$/.test(otp)) {
      setError("کد تأیید باید ۶ رقم باشد.");
      return;
    }

    setError(
      "اتصال به سرویس تأیید OTP هنوز انجام نشده است. پس از اتصال بک‌اند، ثبت‌نام تکمیل می‌شود.",
    );
  };

  const handleBack = () => {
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

              {error && <p className="text-sm text-red-600">{error}</p>}

              <Button type="submit" block>
                دریافت کد تأیید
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

              {error && <p className="text-sm text-red-600">{error}</p>}

              <Button type="submit" block>
                تأیید و ثبت‌نام
              </Button>

              <Button type="button" variant="ghost" block onClick={handleBack}>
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
