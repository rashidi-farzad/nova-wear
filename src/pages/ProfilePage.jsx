import { useState } from "react";
import { useNavigate, Link } from "react-router";
import { UserRound, Mail, Phone, LogOut, MapPin } from "lucide-react";
import OrderHistory from "../features/orders/components/OrderHistory";
import Input from "../components/ui/Input";
import useAuthStore from "../store/authStore";
import Button from "../components/ui/Button";
import AddressManager from "../features/auth/components/AddressManager";

function ProfilePage() {
  const user = useAuthStore((state) => state.user);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const logout = useAuthStore((state) => state.logout);

  const navigate = useNavigate();

  const updateUser = useAuthStore((state) => state.updateUser);

  const [isEditing, setIsEditing] = useState(false);

  const [formData, setFormData] = useState({
    firstName: user?.firstName || "",
    lastName: user?.lastName || "",
    phone: user?.phone || "",
    email: user?.email || "",
    address: user?.address || "",
  });

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  const handleSave = (event) => {
    event.preventDefault();

    updateUser(formData);
    setIsEditing(false);
  };

  if (!isAuthenticated || !user) {
    return (
      <main className="py-20">
        <div className="mx-auto max-w-xl px-4 text-center">
          <UserRound size={48} className="mx-auto mb-5 text-muted" />

          <h1 className="mb-3 text-2xl font-bold">
            هنوز وارد حساب کاربری نشده‌اید
          </h1>

          <p className="mb-6 text-sm text-muted">
            برای مشاهده پروفایل خود ابتدا وارد حساب کاربری شوید.
          </p>

          <Link to="/login">
            <Button>ورود به حساب کاربری</Button>
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="py-10 sm:py-14">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold sm:text-3xl">حساب کاربری من</h1>
          <p className="mt-2 text-sm text-muted">
            اطلاعات حساب کاربری خود را مشاهده کنید.
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-white p-5 sm:p-8">
          <div className="mb-8 flex items-center gap-4">
            <div className="flex size-16 items-center justify-center rounded-full bg-cream">
              <UserRound size={30} />
            </div>

            <div>
              <h2 className="text-lg font-bold">
                {user.firstName} {user.lastName}
              </h2>
              <p className="text-sm text-muted">حساب کاربری NOVA Wear</p>
            </div>
          </div>

          {isEditing ? (
            <form onSubmit={handleSave} className="space-y-5">
              <Input
                label="نام"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                required
              />

              <Input
                label="نام خانوادگی"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                required
              />

              <Input
                label="شماره موبایل"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
              />

              <Input
                label="ایمیل"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
              />

              <Input
                label="آدرس"
                name="address"
                value={formData.address}
                onChange={handleChange}
              />

              <div className="flex gap-3">
                <Button type="submit">ذخیره تغییرات</Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsEditing(false)}
                >
                  انصراف
                </Button>
              </div>
            </form>
          ) : (
            <>
              <div className="space-y-5">
                <div>
                  <p className="text-xs text-muted">نام و نام خانوادگی</p>
                  <p className="font-medium">
                    {user.firstName} {user.lastName}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-muted">شماره موبایل</p>
                  <p className="font-medium">{user.phone || "ثبت نشده"}</p>
                </div>

                <div>
                  <p className="text-xs text-muted">ایمیل</p>
                  <p className="font-medium">{user.email || "ثبت نشده"}</p>
                </div>

                <div>
                  <p className="text-xs text-muted">آدرس</p>
                  <p className="font-medium">
                    {user.address || "آدرسی ثبت نشده"}
                  </p>
                </div>
              </div>

              <Button
                variant="outline"
                className="mt-6"
                onClick={() => setIsEditing(true)}
              >
                ویرایش اطلاعات
              </Button>
            </>
          )}

          <div className="mt-8 border-t border-border pt-6">
            <Button variant="danger" onClick={handleLogout}>
              <LogOut size={18} />
              خروج از حساب کاربری
            </Button>
          </div>
          <AddressManager />
          <OrderHistory />
        </div>
      </div>
    </main>
  );
}

export default ProfilePage;
