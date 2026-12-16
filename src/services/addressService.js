import api from "./api";

const addressService = {
  // دریافت فهرست آدرس‌ها
  getAddresses: () => api.get("/addresses"),

  // ثبت آدرس جدید
  addAddress: (data) => api.post("/addresses", data),

  // ویرایش آدرس
  updateAddress: (addressId, data) =>
    api.patch(`/addresses/${addressId}`, data),

  // حذف آدرس
  deleteAddress: (addressId) => api.delete(`/addresses/${addressId}`),

  // انتخاب آدرس پیش‌فرض
  setDefaultAddress: (addressId) =>
    api.patch(`/addresses/${addressId}/default`),
};

export default addressService;
