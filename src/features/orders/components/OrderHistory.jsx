import { Link } from "react-router";
import { Package, ShoppingBag } from "lucide-react";
import Badge from "../../../components/ui/Badge";

import { orderStatusConfig, paymentStatusConfig } from "../utils/orderStatus";
import useOrderStore from "../../../store/orderStore";
import useAuthStore from "../../../store/authStore";
import Button from "../../../components/ui/Button";

function formatPrice(price) {
  return new Intl.NumberFormat("fa-IR").format(price);
}

function formatDate(date) {
  return new Date(date).toLocaleDateString("fa-IR");
}

const orderStatusLabels = {
  pending: "در انتظار تأیید",
  processing: "در حال پردازش",
  shipped: "ارسال‌شده",
  delivered: "تحویل‌شده",
  cancelled: "لغوشده",
};

const paymentStatusLabels = {
  unpaid: "پرداخت‌نشده",
  paid: "پرداخت‌شده",
  failed: "ناموفق",
};

function OrderHistory() {
  const orders = useOrderStore((state) => state.orders);
  const user = useAuthStore((state) => state.user);

  const userOrders = orders.filter(
    (order) => order.userId === (user?.id || user?.phone),
  );

  if (userOrders.length === 0) {
    return (
      <div className="rounded-2xl border border-border bg-white p-8 text-center">
        <ShoppingBag size={40} className="mx-auto mb-4 text-muted" />

        <h3 className="mb-2 text-lg font-bold">هنوز سفارشی ثبت نکرده‌اید</h3>

        <p className="mb-5 text-sm text-muted">
          سفارش‌های شما پس از ثبت در این قسمت نمایش داده می‌شوند.
        </p>

        <Link to="/products">
          <Button>مشاهده محصولات</Button>
        </Link>
      </div>
    );
  }

  return (
    <section className="space-y-5">
      <div className="flex items-center gap-2">
        <Package size={22} />
        <h2 className="text-xl font-bold">تاریخچه سفارش‌ها</h2>
      </div>

      <div className="space-y-4">
        {userOrders.map((order) => (
          <div
            key={order.id}
            className="rounded-2xl border border-border bg-white p-5"
          >
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs text-muted">شماره سفارش</p>
                <p className="mt-1 font-semibold">{order.id}</p>
              </div>

              <div>
                <p className="text-xs text-muted">تاریخ ثبت</p>
                <p className="mt-1 font-medium">
                  {formatDate(order.createdAt)}
                </p>
              </div>
            </div>

            <div className="grid gap-4 border-t border-border pt-4 sm:grid-cols-3">
              <div>
                <p className="text-xs text-muted">مبلغ نهایی</p>
                <p className="mt-1 font-semibold">
                  {formatPrice(order.finalPrice)} تومان
                </p>
              </div>

              <div>
                <p className="text-xs text-muted">وضعیت سفارش</p>

                <div className="mt-2">
                  <Badge
                    variant={
                      orderStatusConfig[order.status]?.variant || "default"
                    }
                  >
                    {orderStatusConfig[order.status]?.label || order.status}
                  </Badge>
                </div>
              </div>

              <div>
                <p className="text-xs text-muted">وضعیت پرداخت</p>

                <div className="mt-2">
                  <Badge
                    variant={
                      paymentStatusConfig[order.paymentStatus]?.variant ||
                      "default"
                    }
                  >
                    {paymentStatusConfig[order.paymentStatus]?.label ||
                      order.paymentStatus}
                  </Badge>
                </div>
              </div>
            </div>

            <div className="mt-4 border-t border-border pt-4">
              <p className="text-sm text-muted">
                تعداد محصولات:{" "}
                {order.items.reduce((total, item) => total + item.quantity, 0)}
              </p>
            </div>

            <div className="mt-4 border-t border-border pt-4">
              <Link
                to={`/orders/${order.id}`}
                className="text-sm font-semibold text-primary transition hover:opacity-70"
              >
                مشاهده جزئیات سفارش
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default OrderHistory;
