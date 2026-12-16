export const orderStatusConfig = {
  pending: {
    label: "در انتظار تأیید",
    variant: "default",
  },
  processing: {
    label: "در حال پردازش",
    variant: "dark",
  },
  shipped: {
    label: "ارسال‌شده",
    variant: "success",
  },
  delivered: {
    label: "تحویل‌شده",
    variant: "success",
  },
  cancelled: {
    label: "لغوشده",
    variant: "danger",
  },
};

export const paymentStatusConfig = {
  unpaid: {
    label: "پرداخت‌نشده",
    variant: "default",
  },
  paid: {
    label: "پرداخت‌شده",
    variant: "success",
  },
  failed: {
    label: "ناموفق",
    variant: "danger",
  },
};
