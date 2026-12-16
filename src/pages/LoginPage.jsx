import { useState } from "react";
import { useNavigate } from "react-router";

import { UserRound, Phone, Mail, MapPin } from "lucide-react";

import Input from "../components/ui/Input";
import Button from "../components/ui/Button";

import useAuthStore from "../store/authStore";

function LoginPage() {
  const login = useAuthStore((state) => state.login);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    address: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    login(formData);
    navigate("/profile");
  };

  return (
    <main className="py-12 sm:py-20">
      <div className="mx-auto max-w-lg px-4">
        <div className="rounded-2xl border border-border bg-white p-6 sm:p-8">
          <div className="mb-8 text-center">
            <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-full bg-cream">
              <UserRound size={26} />
            </div>

            <h1 className="text-2xl font-bold">ورود به حساب کاربری</h1>

            <p className="mt-2 text-sm text-muted">
              اطلاعات خود را برای ورود آزمایشی وارد کنید.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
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
              placeholder="09123456789"
              value={formData.phone}
              onChange={handleChange}
              required
            />

            <Input
              label="ایمیل"
              name="email"
              type="email"
              placeholder="example@email.com"
              value={formData.email}
              onChange={handleChange}
            />

            <Input
              label="آدرس"
              name="address"
              placeholder="آدرس محل سکونت"
              value={formData.address}
              onChange={handleChange}
            />

            <Button type="submit" block>
              ورود به حساب کاربری
            </Button>
          </form>
        </div>
      </div>
    </main>
  );
}

export default LoginPage;
