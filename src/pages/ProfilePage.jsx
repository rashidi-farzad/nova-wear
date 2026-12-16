import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router";
import { UserRound, LogOut } from "lucide-react";

import userService from "../services/userService";
import authService from "../services/authService";

import OrderHistory from "../features/orders/components/OrderHistory";
import AddressManager from "../features/auth/components/AddressManager";

import Input from "../components/ui/Input";
import Button from "../components/ui/Button";

import useAuthStore from "../store/authStore";
import useTokenStore from "../store/tokenStore";

import { getApiError } from "../utils/apiError";

function ProfilePage() {
  const user = useAuthStore((state) => state.user);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const logout = useAuthStore((state) => state.logout);
  const updateUser = useAuthStore((state) => state.updateUser);

  const clearAccessToken = useTokenStore((state) => state.clearAccessToken);

  const navigate = useNavigate();

  const [isEditing, setIsEditing] = useState(false);

  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [logoutError, setLogoutError] = useState("");

  const [isSavingProfile, setIsSavingProfile] = useState(false);
  const [saveProfileError, setSaveProfileError] = useState("");

  const [isLoadingProfile, setIsLoadingProfile] = useState(true);
  const [profileError, setProfileError] = useState("");
  const [profileRetry, setProfileRetry] = useState(0);

  const [formData, setFormData] = useState({
    firstName: user?.firstName || "",
    lastName: user?.lastName || "",
  });

  // دریافت اطلاعات پروفایل از سرور
  useEffect(() => {
    let isActive = true;

    const fetchProfile = async () => {
      try {
        setIsLoadingProfile(true);
        setProfileError("");

        const response = await userService.getProfile();

        const profile = response.data?.data?.user ?? response.data?.data;

        if (!profile || typeof profile !== "object") {
          throw new Error("اطلاعات پروفایل دریافت نشد.");
        }

        if (isActive) {
          updateUser({
            id: profile.id,
            phone: profile.phone || "",
            firstName: profile.firstName || profile.first_name || "",
            lastName: profile.lastName || profile.last_name || "",
            role: profile.role,
          });
        }
      } catch (error) {
        if (isActive) {
          setProfileError(getApiError(error).message);
        }
      } finally {
        if (isActive) {
          setIsLoadingProfile(false);
        }
      }
    };

    fetchProfile();

    return () => {
      isActive = false;
    };
  }, [updateUser, profileRetry]);

  // خروج از حساب کاربری
  const handleLogout = async () => {
    if (isLoggingOut) return;

    setIsLoggingOut(true);
    setLogoutError("");

    try {
      await authService.logout();
    } catch (error) {
      // حتی در صورت خطای سرور، نشست محلی کاربر پاک می‌شود.
      console.warn("Logout request failed:", error);
    } finally {
      clearAccessToken();
      logout();

      navigate("/", { replace: true });

      setIsLoggingOut(false);
    }
  };

  // مدیریت تغییر فیلدهای فرم
  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));

    setSaveProfileError("");
  };

  // شروع ویرایش اطلاعات
  const handleStartEdit = () => {
    setFormData({
      firstName: user?.firstName || "",
      lastName: user?.lastName || "",
    });

    setSaveProfileError("");
    setIsEditing(true);
  };

  // ذخیره اطلاعات پروفایل
  const handleSave = async (event) => {
    event.preventDefault();

    if (isSavingProfile) return;

    const firstName = formData.firstName.trim();
    const lastName = formData.lastName.trim();

    if (firstName.length < 2 || lastName.length < 2) {
      setSaveProfileError("نام و نام خانوادگی باید حداقل ۲ کاراکتر باشند.");
      return;
    }

    try {
      setIsSavingProfile(true);
      setSaveProfileError("");

      await userService.updateProfile({
        firstName,
        lastName,
      });

      updateUser({
        firstName,
        lastName,
      });

      setIsEditing(false);
    } catch (error) {
      setSaveProfileError(getApiError(error).message);
    } finally {
      setIsSavingProfile(false);
    }
  };

  // لغو ویرایش
  const handleCancelEdit = () => {
    setFormData({
      firstName: user?.firstName || "",
      lastName: user?.lastName || "",
    });

    setSaveProfileError("");
    setIsEditing(false);
  };

  // وضعیت کاربر واردنشده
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

  // وضعیت بارگذاری پروفایل
  if (isLoadingProfile) {
    return (
      <main className="flex min-h-[50vh] items-center justify-center">
        <p className="text-sm text-muted">در حال دریافت اطلاعات پروفایل...</p>
      </main>
    );
  }

  // خطای دریافت پروفایل
  if (profileError) {
    return (
      <main className="py-20">
        <div className="mx-auto max-w-xl px-4 text-center">
          <p className="mb-4 text-sm leading-7 text-red-600">{profileError}</p>

          <Button onClick={() => setProfileRetry((previous) => previous + 1)}>
            تلاش مجدد
          </Button>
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
          {/* اطلاعات کاربر */}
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

          {/* فرم ویرایش اطلاعات */}
          {isEditing ? (
            <form onSubmit={handleSave} className="space-y-5">
              <Input
                label="نام"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                required
                minLength={2}
                maxLength={100}
              />

              <Input
                label="نام خانوادگی"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                required
                minLength={2}
                maxLength={100}
              />

              {saveProfileError && (
                <p className="text-sm leading-7 text-red-600">
                  {saveProfileError}
                </p>
              )}

              <div className="flex gap-3">
                <Button type="submit" disabled={isSavingProfile}>
                  {isSavingProfile ? "در حال ذخیره..." : "ذخیره تغییرات"}
                </Button>

                <Button
                  type="button"
                  variant="outline"
                  onClick={handleCancelEdit}
                  disabled={isSavingProfile}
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
              </div>

              <Button
                variant="outline"
                className="mt-6"
                onClick={handleStartEdit}
              >
                ویرایش اطلاعات
              </Button>
            </>
          )}

          {/* خروج از حساب کاربری */}
          <div className="mt-8 border-t border-border pt-6">
            {logoutError && (
              <p className="mb-3 text-sm text-red-600">{logoutError}</p>
            )}

            <Button
              variant="danger"
              onClick={handleLogout}
              disabled={isLoggingOut}
            >
              <LogOut size={18} />

              {isLoggingOut ? "در حال خروج..." : "خروج از حساب کاربری"}
            </Button>
          </div>

          {/* مدیریت آدرس‌ها */}
          <AddressManager />

          {/* تاریخچه سفارش‌ها */}
          <OrderHistory />
        </div>
      </div>
    </main>
  );
}

export default ProfilePage;
