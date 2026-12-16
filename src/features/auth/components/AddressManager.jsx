import { useState } from "react";
import { MapPin, Plus, X, Trash2, Pencil } from "lucide-react";

import useAuthStore from "../../../store/authStore";
import Button from "../../../components/ui/Button";
import Input from "../../../components/ui/Input";
import Textarea from "../../../components/ui/Textarea";

function AddressManager() {
  const addresses = useAuthStore((state) => state.user?.addresses || []);

  const addAddress = useAuthStore((state) => state.addAddress);
  const updateAddress = useAuthStore((state) => state.updateAddress);
  const removeAddress = useAuthStore((state) => state.removeAddress);

  const setDefaultAddress = useAuthStore((state) => state.setDefaultAddress);

  const [isAdding, setIsAdding] = useState(false);
  const [editingAddressId, setEditingAddressId] = useState(null);

  const [formData, setFormData] = useState({
    title: "",
    recipient: "",
    phone: "",
    province: "",
    city: "",
    postalCode: "",
    fullAddress: "",
  });

  const resetForm = () => {
    setFormData({
      title: "",
      recipient: "",
      phone: "",
      province: "",
      city: "",
      postalCode: "",
      fullAddress: "",
    });

    setEditingAddressId(null);
    setIsAdding(false);
  };

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (editingAddressId !== null) {
      updateAddress(editingAddressId, formData);
    } else {
      addAddress(formData);
    }

    resetForm();
  };

  const handleEdit = (address) => {
    setFormData({
      title: address.title,
      recipient: address.recipient,
      phone: address.phone,
      province: address.province,
      city: address.city,
      postalCode: address.postalCode,
      fullAddress: address.fullAddress,
    });

    setEditingAddressId(address.id);
    setIsAdding(true);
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
          onClick={() => {
            resetForm();
            setIsAdding(true);
          }}
        >
          <Plus size={18} />
          افزودن آدرس
        </Button>
      </div>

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
              className="text-muted hover:text-foreground"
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
          />

          <Input
            label="نام تحویل‌گیرنده"
            name="recipient"
            value={formData.recipient}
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
            value={formData.postalCode}
            onChange={handleChange}
            required
          />

          <Textarea
            label="آدرس کامل"
            name="fullAddress"
            value={formData.fullAddress}
            onChange={handleChange}
            rows={4}
            required
          />

          <div className="flex flex-wrap gap-3">
            <Button type="submit">
              {editingAddressId !== null ? "ذخیره تغییرات" : "ثبت آدرس"}
            </Button>

            <Button type="button" variant="outline" onClick={resetForm}>
              انصراف
            </Button>
          </div>
        </form>
      )}

      {addresses.length === 0 && !isAdding ? (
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
                    onClick={() => setDefaultAddress(address.id)}
                  >
                    انتخاب به‌عنوان آدرس پیش‌فرض
                  </Button>
                )}

                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleEdit(address)}
                >
                  <Pencil size={16} />
                  ویرایش
                </Button>

                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => removeAddress(address.id)}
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
