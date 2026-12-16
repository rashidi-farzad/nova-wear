import { Link, useParams } from "react-router";
import {
  Package,
  MapPin,
  CreditCard,
  ShoppingBag,
  ArrowRight,
} from "lucide-react";

import Badge from "../components/ui/Badge";
import Button from "../components/ui/Button";

import {
  orderStatusConfig,
  paymentStatusConfig,
} from "../features/orders/utils/orderStatus";

import useOrderStore from "../store/orderStore";

function formatPrice(price) {
  return new Intl.NumberFormat("fa-IR").format(price || 0);
}

function formatDate(date) {
  if (!date) return "نامشخص";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "نامشخص";
  }

  return new Intl.DateTimeFormat("fa-IR", {
    dateStyle: "long",
    timeStyle: "short",
  }).format(parsedDate);
}

function OrderDetailsPage() {
  const { orderId } = useParams();

  const order = useOrderStore((state) =>
    state.orders.find((item) => item.id === orderId),
  );

  if (!order) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <Package size={48} className="mx-auto mb-4 text-muted" />

        <h1 className="mb-3 text-xl font-bold">سفارش موردنظر پیدا نشد</h1>

        <p className="mb-6 text-sm text-muted">
          ممکن است سفارش حذف شده باشد یا شماره سفارش معتبر نباشد.
        </p>

        <Link to="/profile">
          <Button>بازگشت به پروفایل</Button>
        </Link>
      </div>
    );
  }

  const address = order.address || {};

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <Link
        to="/profile"
        className="mb-8 inline-flex items-center gap-2 text-sm text-muted transition hover:text-primary"
      >
        <ArrowRight size={18} />
        بازگشت به پروفایل
      </Link>

      <div className="mb-8">
        <h1 className="text-2xl font-bold">جزئیات سفارش</h1>

        <p className="mt-2 text-sm text-muted">شماره سفارش: {order.id}</p>

        <p className="mt-1 text-sm text-muted">
          تاریخ ثبت: {formatDate(order.createdAt)}
        </p>
      </div>

      <div className="mb-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-border bg-white p-5">
          <div className="mb-3 flex items-center gap-2">
            <Package size={20} />
            <h2 className="font-bold">وضعیت سفارش</h2>
          </div>

          <Badge
            variant={orderStatusConfig[order.status]?.variant || "default"}
          >
            {orderStatusConfig[order.status]?.label || order.status}
          </Badge>
        </div>

        <div className="rounded-2xl border border-border bg-white p-5">
          <div className="mb-3 flex items-center gap-2">
            <CreditCard size={20} />
            <h2 className="font-bold">وضعیت پرداخت</h2>
          </div>

          <Badge
            variant={
              paymentStatusConfig[order.paymentStatus]?.variant || "default"
            }
          >
            {paymentStatusConfig[order.paymentStatus]?.label ||
              order.paymentStatus ||
              "نامشخص"}
          </Badge>
        </div>
      </div>

      <div className="mb-6 rounded-2xl border border-border bg-white p-5">
        <div className="mb-5 flex items-center gap-2">
          <ShoppingBag size={20} />
          <h2 className="font-bold">محصولات سفارش</h2>
        </div>

        {!order.items?.length ? (
          <p className="py-6 text-center text-sm text-muted">
            اطلاعات محصولات این سفارش موجود نیست.
          </p>
        ) : (
          <div className="space-y-5">
            {order.items.map((item, index) => (
              <div
                key={item.variantId || `${item.productId}-${index}`}
                className="flex flex-col gap-4 border-b border-border pb-5 last:border-0 last:pb-0 sm:flex-row"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-24 w-24 rounded-xl object-cover"
                />

                <div className="flex-1">
                  <h3 className="font-semibold">{item.name}</h3>

                  <p className="mt-2 text-sm text-muted">رنگ: {item.color}</p>

                  <p className="mt-1 text-sm text-muted">سایز: {item.size}</p>

                  <p className="mt-1 text-sm text-muted">
                    تعداد: {formatPrice(item.quantity)}
                  </p>
                </div>

                <div className="font-semibold">
                  {formatPrice(item.price * item.quantity)} تومان
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="mb-6 rounded-2xl border border-border bg-white p-5">
        <div className="mb-4 flex items-center gap-2">
          <MapPin size={20} />
          <h2 className="font-bold">آدرس تحویل</h2>
        </div>

        <p className="text-sm leading-7 text-muted">
          {address.province}، {address.city}
        </p>

        <p className="mt-1 text-sm leading-7 text-muted">
          {address.fullAddress || address.address || "آدرس ثبت نشده است."}
        </p>

        <p className="mt-2 text-sm text-muted">
          کد پستی: {address.postalCode || "ثبت نشده"}
        </p>

        <p className="mt-2 text-sm text-muted">
          گیرنده: {address.recipient || address.recipientName || "نامشخص"}
        </p>

        <p className="mt-1 text-sm text-muted">
          شماره تماس: {address.phone || address.recipientPhone || "نامشخص"}
        </p>
      </div>

      <div className="rounded-2xl border border-border bg-white p-5">
        <h2 className="mb-5 font-bold">خلاصه پرداخت</h2>

        <div className="space-y-3 text-sm">
          <div className="flex justify-between">
            <span className="text-muted">جمع محصولات</span>
            <span>{formatPrice(order.totalPrice)} تومان</span>
          </div>

          <div className="flex justify-between">
            <span className="text-muted">هزینه ارسال</span>
            <span>
              {order.shippingCost === 0
                ? "رایگان"
                : `${formatPrice(order.shippingCost)} تومان`}
            </span>
          </div>

          <div className="flex justify-between border-t border-border pt-4 text-base font-bold">
            <span>مبلغ نهایی</span>
            <span>
              {formatPrice(
                order.finalPrice ??
                  order.totalPrice + (order.shippingCost || 0),
              )}{" "}
              تومان
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default OrderDetailsPage;
