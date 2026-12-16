import { useEffect, useState } from "react";
import { MapPin, Plus, X, Trash2, Pencil } from "lucide-react";

import addressService from "../../../services/addressService";
import { mapAddressFromApi, mapAddressToApi } from "../utils/addressMapper";
import { getApiError } from "../../../utils/apiError";

import useAuthStore from "../../../store/authStore";
import Button from "../../../components/ui/Button";
import Input from "../../../components/ui/Input";
import Textarea from "../../../components/ui/Textarea";

// تبدیل اعداد فارسی و عربی به انگلیسی
function normalizeDigits(value) {
  return String(value ?? "")
    .replace(/[۰-۹]/g, (digit) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit)))
    .replace(/[٠-٩]/g, (digit) => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)));
}

// ساختار فرم خالی
const emptyForm = {
  title: "",
  recipient: "",
  phone: "",
  province: "",
  city: "",
  postalCode: "",
  fullAddress: "",
};

// دریافت آدرس‌ها و تبدیل آن‌ها به ساختار فرانت‌اند
const getAddressList = async () => {
  const response = await addressService.getAddresses();
  const result = response.data?.data;

  const addressList = Array.isArray(result) ? result : result?.addresses;

  if (!Array.isArray(addressList)) {
    throw new Error("ساختار اطلاعات آدرس‌ها از سرور معتبر نیست.");
  }

  return addressList.map(mapAddressFromApi);
};

// ذخیره آدرس‌ها در Zustand
const updateAddressStore = (addresses) => {
  useAuthStore.setState((state) => {
    if (!state.user) return state;

    return {
      user: {
        ...state.user,
        addresses,
      },
    };
  });
};

function AddressManager() {
  const addresses = useAuthStore((state) => state.user?.addresses || []);

  const [isAdding, setIsAdding] = useState(false);
  const [editingAddressId, setEditingAddressId] = useState(null);

  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [loadRetry, setLoadRetry] = useState(0);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const [isActionLoading, setIsActionLoading] = useState(false);
  const [actionError, setActionError] = useState("");

  const [formData, setFormData] = useState(emptyForm);

  // دریافت آدرس‌ها
  useEffect(() => {
    let isActive = true;

    const fetchAddresses = async () => {
      try {
        setIsLoading(true);
        setLoadError("");

        const addressList = await getAddressList();

        if (isActive) {
          updateAddressStore(addressList);
        }
      } catch (error) {
        if (isActive) {
          setLoadError(getApiError(error).message);
        }
      } finally {
        if (isActive) {
          setIsLoading(false);
        }
      }
    };

    fetchAddresses();

    return () => {
      isActive = false;
    };
  }, [loadRetry]);

  // بازنشانی فرم
  const resetForm = () => {
    setFormData({ ...emptyForm });
    setEditingAddressId(null);
    setIsAdding(false);
    setSubmitError("");
  };

  // مدیریت تغییر فیلدهای فرم
  const handleChange = (event) => {
    const { name, value } = event.target;

    // تبدیل اعداد هنگام ورود برای فیلدهای عددی
    if (name === "phone" || name === "postalCode") {
      const normalizedValue = normalizeDigits(value).replace(/\D/g, "");
      const maxLength = name === "phone" ? 11 : 10;

      setFormData((previousData) => ({
        ...previousData,
        [name]: normalizedValue.slice(0, maxLength),
      }));
    } else {
      setFormData((previousData) => ({
        ...previousData,
        [name]: value,
      }));
    }

    setSubmitError("");
  };

  // اعتبارسنجی اطلاعات آدرس
  const validateAddress = () => {
    const trimmedData = {
      title: formData.title.trim(),
      recipient: formData.recipient.trim(),
      phone: normalizeDigits(formData.phone).trim(),
      province: formData.province.trim(),
      city: formData.city.trim(),
      postalCode: normalizeDigits(formData.postalCode).trim(),
      fullAddress: formData.fullAddress.trim(),
    };

    if (Object.values(trimmedData).some((value) => !value)) {
      setSubmitError("لطفاً تمام فیلدها را تکمیل کنید.");
      return null;
    }

    if (trimmedData.recipient.length < 2) {
      setSubmitError("نام تحویل‌گیرنده باید حداقل ۲ کاراکتر باشد.");
      return null;
    }

    if (!/^09\d{9}$/.test(trimmedData.phone)) {
      setSubmitError("شماره موبایل باید ۱۱ رقم و با 09 شروع شود.");
      return null;
    }

    if (trimmedData.province.length < 2) {
      setSubmitError("نام استان باید حداقل ۲ کاراکتر باشد.");
      return null;
    }

    if (trimmedData.city.length < 2) {
      setSubmitError("نام شهر باید حداقل ۲ کاراکتر باشد.");
      return null;
    }

    if (!/^\d{10}$/.test(trimmedData.postalCode)) {
      setSubmitError("کد پستی باید دقیقاً ۱۰ رقم باشد.");
      return null;
    }

    if (trimmedData.fullAddress.length < 10) {
      setSubmitError("آدرس کامل باید حداقل ۱۰ کاراکتر باشد.");
      return null;
    }

    return trimmedData;
  };

  // ثبت یا ویرایش آدرس
  const handleSubmit = async (event) => {
    event.preventDefault();

    if (isSubmitting || isActionLoading) return;

    const validatedData = validateAddress();

    if (!validatedData) return;

    try {
      setIsSubmitting(true);
      setSubmitError("");
      setActionError("");

      const addressData = mapAddressToApi(validatedData);

      if (editingAddressId !== null) {
        await addressService.updateAddress(editingAddressId, addressData);
      } else {
        await addressService.addAddress(addressData);
      }

      const addressList = await getAddressList();

      updateAddressStore(addressList);

      resetForm();
    } catch (error) {
      setSubmitError(getApiError(error).message);
    } finally {
      setIsSubmitting(false);
    }
  };

  // آماده‌سازی فرم ویرایش
  const handleEdit = (address) => {
    if (isSubmitting || isActionLoading) return;

    setFormData({
      title: address.title || "",
      recipient: address.recipient || "",
      phone: normalizeDigits(address.phone || ""),
      province: address.province || "",
      city: address.city || "",
      postalCode: normalizeDigits(address.postalCode || ""),
      fullAddress: address.fullAddress || "",
    });

    setEditingAddressId(address.id);
    setSubmitError("");
    setActionError("");
    setIsAdding(true);
  };

  // حذف آدرس
  const handleDelete = async (addressId) => {
    if (isActionLoading || isSubmitting) return;

    const confirmed = window.confirm("آیا از حذف این آدرس اطمینان دارید؟");

    if (!confirmed) return;

    try {
      setIsActionLoading(true);
      setActionError("");
      setSubmitError("");

      await addressService.deleteAddress(addressId);

      const addressList = await getAddressList();

      updateAddressStore(addressList);

      if (String(editingAddressId) === String(addressId)) {
        resetForm();
      }
    } catch (error) {
      setActionError(getApiError(error).message);
    } finally {
      setIsActionLoading(false);
    }
  };

  // انتخاب آدرس پیش‌فرض
  const handleSetDefault = async (addressId) => {
    if (isActionLoading || isSubmitting) return;

    try {
      setIsActionLoading(true);
      setActionError("");
      setSubmitError("");

      await addressService.setDefaultAddress(addressId);

      const addressList = await getAddressList();

      updateAddressStore(addressList);
    } catch (error) {
      setActionError(getApiError(error).message);
    } finally {
      setIsActionLoading(false);
    }
  };

  return (
    <section className="mt-8 border-t border-border pt-8">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold">آدرس‌های من</h2>

          <p className="mt-1 text-sm text-muted">
            آدرس‌های موردنظر برای دریافت سفارش‌ها
          </p>
        </div>

        <Button
          disabled={
            isSubmitting || isActionLoading || isLoading || Boolean(loadError)
          }
          onClick={() => {
            resetForm();
            setActionError("");
            setIsAdding(true);
          }}
        >
          <Plus size={18} />
          افزودن آدرس
        </Button>
      </div>

      {/* خطاهای عملیات */}
      {actionError && (
        <p className="mb-5 rounded-lg bg-red-50 p-3 text-sm text-red-600">
          {actionError}
        </p>
      )}

      {/* فرم افزودن و ویرایش */}
      {isAdding && (
        <form
          onSubmit={handleSubmit}
          className="mb-6 space-y-5 rounded-xl border border-border p-5"
        >
          <div className="flex items-center justify-between">
            <h3 className="font-bold">
              {editingAddressId !== null ? "ویرایش آدرس" : "ثبت آدرس جدید"}
            </h3>

            <button
              type="button"
              onClick={resetForm}
              disabled={isSubmitting || isActionLoading}
              className="text-muted hover:text-foreground disabled:opacity-50"
            >
              <X size={20} />
            </button>
          </div>

          <Input
            label="عنوان آدرس"
            name="title"
            placeholder="مثلاً خانه یا محل کار"
            value={formData.title}
            onChange={handleChange}
            required
            maxLength={50}
          />

          <Input
            label="نام تحویل‌گیرنده"
            name="recipient"
            value={formData.recipient}
            onChange={handleChange}
            required
            maxLength={100}
          />

          <Input
            label="شماره موبایل"
            name="phone"
            type="tel"
            value={formData.phone}
            onChange={handleChange}
            required
            maxLength={11}
            inputMode="numeric"
          />

          <div className="grid gap-5 sm:grid-cols-2">
            <Input
              label="استان"
              name="province"
              value={formData.province}
              onChange={handleChange}
              required
            />

            <Input
              label="شهر"
              name="city"
              value={formData.city}
              onChange={handleChange}
              required
            />
          </div>

          <Input
            label="کد پستی"
            name="postalCode"
            type="text"
            value={formData.postalCode}
            onChange={handleChange}
            required
            maxLength={10}
            inputMode="numeric"
          />

          <Textarea
            label="آدرس کامل"
            name="fullAddress"
            value={formData.fullAddress}
            onChange={handleChange}
            rows={4}
            required
            maxLength={500}
          />

          {submitError && (
            <p className="text-sm leading-7 text-red-600">{submitError}</p>
          )}

          <div className="flex flex-wrap gap-3">
            <Button type="submit" disabled={isSubmitting || isActionLoading}>
              {isSubmitting
                ? "در حال ذخیره..."
                : editingAddressId !== null
                  ? "ذخیره تغییرات"
                  : "ثبت آدرس"}
            </Button>

            <Button
              type="button"
              variant="outline"
              onClick={resetForm}
              disabled={isSubmitting || isActionLoading}
            >
              انصراف
            </Button>
          </div>
        </form>
      )}

      {/* نمایش آدرس‌ها */}
      {isLoading ? (
        <p className="py-8 text-center text-sm text-muted">
          در حال دریافت آدرس‌ها...
        </p>
      ) : loadError ? (
        <div className="py-8 text-center">
          <p className="mb-4 text-sm text-red-600">{loadError}</p>

          <Button
            variant="outline"
            onClick={() => setLoadRetry((previous) => previous + 1)}
          >
            تلاش مجدد
          </Button>
        </div>
      ) : addresses.length === 0 && !isAdding ? (
        <div className="rounded-xl border border-dashed border-border py-10 text-center">
          <MapPin size={32} className="mx-auto mb-3 text-muted" />

          <p className="font-medium">هنوز آدرسی ثبت نکرده‌اید.</p>

          <p className="mt-2 text-sm text-muted">
            برای ثبت آدرس جدید از دکمه افزودن آدرس استفاده کنید.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {addresses.map((address) => (
            <div
              key={address.id}
              className="rounded-xl border border-border p-5"
            >
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <h3 className="font-bold">{address.title}</h3>

                {address.isDefault && (
                  <span className="rounded-full bg-cream px-3 py-1 text-xs">
                    آدرس پیش‌فرض
                  </span>
                )}
              </div>

              <div className="space-y-2 text-sm">
                <p>
                  <span className="text-muted">تحویل‌گیرنده: </span>
                  {address.recipient}
                </p>

                <p>
                  <span className="text-muted">شماره تماس: </span>
                  {address.phone}
                </p>

                <p>
                  <span className="text-muted">استان و شهر: </span>
                  {address.province}، {address.city}
                </p>

                <p>
                  <span className="text-muted">کد پستی: </span>
                  {address.postalCode}
                </p>

                <p>
                  <span className="text-muted">آدرس: </span>
                  {address.fullAddress}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap justify-end gap-3">
                {!address.isDefault && (
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={isActionLoading || isSubmitting}
                    onClick={() => handleSetDefault(address.id)}
                  >
                    انتخاب به‌عنوان آدرس پیش‌فرض
                  </Button>
                )}

                <Button
                  variant="outline"
                  size="sm"
                  disabled={isActionLoading || isSubmitting}
                  onClick={() => handleEdit(address)}
                >
                  <Pencil size={16} />
                  ویرایش
                </Button>

                <Button
                  variant="danger"
                  size="sm"
                  disabled={isActionLoading || isSubmitting}
                  onClick={() => handleDelete(address.id)}
                >
                  <Trash2 size={16} />
                  حذف آدرس
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default AddressManager;
