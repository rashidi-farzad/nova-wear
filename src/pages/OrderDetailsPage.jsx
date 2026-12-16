import { Link, useParams } from "react-router";
import {
  Package,
  MapPin,
  CreditCard,
  ShoppingBag,
  ArrowRight,
} from "lucide-react";

import Badge from "../components/ui/Badge";

import {
  orderStatusConfig,
  paymentStatusConfig,
} from "../features/orders/utils/orderStatus";

import useOrderStore from "../store/orderStore";
import Button from "../components/ui/Button";
import Select from "../components/ui/Select";

function formatPrice(price) {
  return new Intl.NumberFormat("fa-IR").format(price || 0);
}

function formatDate(date) {
  return new Date(date).toLocaleString("fa-IR");
}

function OrderDetailsPage() {
  const { orderId } = useParams();

  const order = useOrderStore((state) =>
    state.orders.find((item) => item.id === orderId),
  );

  const updateOrderStatus = useOrderStore((state) => state.updateOrderStatus);

  const updatePaymentStatus = useOrderStore(
    (state) => state.updatePaymentStatus,
  );

  if (!order) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <Package size={48} className="mx-auto mb-4 text-muted" />

        <h1 className="mb-3 text-xl font-bold">سفارش موردنظر پیدا نشد</h1>

        <Link to="/profile">
          <Button>بازگشت به پروفایل</Button>
        </Link>
      </div>
    );
  }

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
              order.paymentStatus}
          </Badge>
        </div>
      </div>

      <div className="mb-6 rounded-2xl border border-border bg-white p-5">
        <h2 className="mb-5 font-bold">مدیریت وضعیت سفارش (آزمایشی)</h2>

        <div className="grid gap-5 sm:grid-cols-2">
          <Select
            label="وضعیت سفارش"
            name="orderStatus"
            value={order.status}
            onChange={(event) =>
              updateOrderStatus(order.id, event.target.value)
            }
            options={[
              { value: "pending", label: "در انتظار تأیید" },
              { value: "processing", label: "در حال پردازش" },
              { value: "shipped", label: "ارسال‌شده" },
              { value: "delivered", label: "تحویل‌شده" },
              ...(order.status === "pending"
                ? [{ value: "cancelled", label: "لغوشده" }]
                : []),
            ]}
          />

          <Select
            label="وضعیت پرداخت"
            name="paymentStatus"
            value={order.paymentStatus}
            onChange={(event) =>
              updatePaymentStatus(order.id, event.target.value)
            }
            options={[
              { value: "unpaid", label: "پرداخت‌نشده" },
              { value: "paid", label: "پرداخت‌شده" },
              { value: "failed", label: "ناموفق" },
            ]}
          />
        </div>
      </div>

      <div className="mb-6 rounded-2xl border border-border bg-white p-5">
        <div className="mb-5 flex items-center gap-2">
          <ShoppingBag size={20} />
          <h2 className="font-bold">محصولات سفارش</h2>
        </div>

        <div className="space-y-5">
          {order.items.map((item) => (
            <div
              key={item.variantId}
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
                  تعداد: {item.quantity}
                </p>
              </div>

              <div className="font-semibold">
                {formatPrice(item.price * item.quantity)} تومان
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mb-6 rounded-2xl border border-border bg-white p-5">
        <div className="mb-4 flex items-center gap-2">
          <MapPin size={20} />
          <h2 className="font-bold">آدرس تحویل</h2>
        </div>

        <p className="text-sm leading-7 text-muted">
          {order.address?.province}، {order.address?.city}،{" "}
          {order.address?.address}
        </p>

        <p className="mt-2 text-sm text-muted">
          کد پستی: {order.address?.postalCode}
        </p>

        <p className="mt-2 text-sm text-muted">
          گیرنده: {order.address?.recipientName}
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
            <span>{formatPrice(order.finalPrice)} تومان</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default OrderDetailsPage;
