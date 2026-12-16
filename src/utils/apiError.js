export function getApiError(error) {
  // خطای دریافتی از بک‌اند
  if (error.response) {
    const data = error.response.data;

    return {
      message: data?.message || "خطایی از سمت سرور رخ داده است.",
      status: error.response.status,
      errors: Array.isArray(data?.errors) ? data.errors : [],
    };
  }

  // درخواست ارسال شده اما پاسخی دریافت نشده
  if (error.request) {
    return {
      message: "ارتباط با سرور برقرار نشد. اتصال اینترنت را بررسی کنید.",
      status: null,
      errors: [],
    };
  }

  // خطاهای اعتبارسنجی و خطاهای محلی
  return {
    message: error.message || "خطای غیرمنتظره‌ای رخ داده است.",
    status: null,
    errors: [],
  };
}
