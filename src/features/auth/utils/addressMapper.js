function normalizeDigits(value) {
  return String(value ?? "")
    .replace(/[۰-۹]/g, (digit) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit)))
    .replace(/[٠-٩]/g, (digit) => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)));
}

export function mapAddressFromApi(address) {
  return {
    id: address.id,
    title: address.title || "آدرس من",
    recipient: address.recipientName || "",
    phone: address.recipientPhone || "",
    province: address.province || "",
    city: address.city || "",
    postalCode: address.postalCode || "",
    fullAddress: address.fullAddress || "",
    plaque: address.plaque || "",
    unit: address.unit || "",
    isDefault: Boolean(address.isDefault),
  };
}

export function mapAddressToApi(address) {
  const title = address.title.trim();
  const recipient = address.recipient.trim();
  const phone = normalizeDigits(address.phone).trim();
  const province = address.province.trim();
  const city = address.city.trim();
  const postalCode = normalizeDigits(address.postalCode).trim();
  const fullAddress = address.fullAddress.trim();

  if (!title) {
    throw new Error("عنوان آدرس را وارد کنید.");
  }

  if (recipient.length < 2) {
    throw new Error("نام تحویل‌گیرنده باید حداقل ۲ کاراکتر باشد.");
  }

  if (!/^09\d{9}$/.test(phone)) {
    throw new Error("شماره موبایل باید ۱۱ رقم و با 09 شروع شود.");
  }

  if (province.length < 2) {
    throw new Error("نام استان باید حداقل ۲ کاراکتر باشد.");
  }

  if (city.length < 2) {
    throw new Error("نام شهر باید حداقل ۲ کاراکتر باشد.");
  }

  if (!/^\d{10}$/.test(postalCode)) {
    throw new Error("کد پستی باید دقیقاً ۱۰ رقم باشد.");
  }

  if (fullAddress.length < 10) {
    throw new Error("آدرس کامل باید حداقل ۱۰ کاراکتر باشد.");
  }

  return {
    title,
    recipientName: recipient,
    recipientPhone: phone,
    province,
    city,
    postalCode,
    fullAddress,

    ...(address.plaque?.trim() && {
      plaque: address.plaque.trim(),
    }),

    ...(address.unit?.trim() && {
      unit: address.unit.trim(),
    }),
  };
}
