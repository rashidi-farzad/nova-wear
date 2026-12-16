import { useMemo, useState } from "react";
import { Package, Clock, Truck, Wallet } from "lucide-react";
import { Link } from "react-router";

import useOrderStore from "../../store/orderStore";
import Input from "../../components/ui/Input";
import Select from "../../components/ui/Select";
import Badge from "../../components/ui/Badge";

import {
  orderStatusConfig,
  paymentStatusConfig,
} from "../../features/orders/utils/orderStatus";

function formatPrice(price) {
  return new Intl.NumberFormat("fa-IR").format(price || 0);
}

function formatDate(date) {
  if (!date) return "نامشخص";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "نامشخص";
  }

  return parsedDate.toLocaleDateString("fa-IR");
}

function AdminOrdersPage() {
  const orders = useOrderStore((state) => state.orders);

  const updateOrderStatus = useOrderStore((state) => state.updateOrderStatus);

  const updatePaymentStatus = useOrderStore(
    (state) => state.updatePaymentStatus,
  );

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  // محاسبه آمار کلی سفارش‌ها
  const stats = useMemo(() => {
    const pendingOrders = orders.filter(
      (order) => order.status === "pending",
    ).length;

    const shippedOrders = orders.filter(
      (order) => order.status === "shipped",
    ).length;

    const paidRevenue = orders
      .filter((order) => order.paymentStatus === "paid")
      .reduce(
        (total, order) => total + (order.finalPrice ?? order.totalPrice ?? 0),
        0,
      );

    return {
      totalOrders: orders.length,
      pendingOrders,
      shippedOrders,
      paidRevenue,
    };
  }, [orders]);

  const statCards = [
    {
      title: "کل سفارش‌ها",
      value: formatPrice(stats.totalOrders),
      icon: Package,
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "در انتظار تأیید",
      value: formatPrice(stats.pendingOrders),
      icon: Clock,
      color: "bg-amber-50 text-amber-600",
    },
    {
      title: "ارسال‌شده",
      value: formatPrice(stats.shippedOrders),
      icon: Truck,
      color: "bg-purple-50 text-purple-600",
    },
    {
      title: "درآمد پرداخت‌شده",
      value: `${formatPrice(stats.paidRevenue)} تومان`,
      icon: Wallet,
      color: "bg-green-50 text-green-600",
    },
  ];

  // جستجو و فیلتر سفارش‌ها
  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const searchValue = search.trim().toLowerCase();

      const matchesSearch =
        String(order.id || "")
          .toLowerCase()
          .includes(searchValue) ||
        String(order.userId || "")
          .toLowerCase()
          .includes(searchValue) ||
        String(order.address?.phone || "").includes(searchValue);

      const matchesStatus =
        statusFilter === "all" || order.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [orders, search, statusFilter]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <div className="mb-8">
        <h1 className="text-2xl font-bold">مدیریت سفارش‌ها</h1>

        <p className="mt-2 text-sm text-muted">
          مشاهده و مدیریت سفارش‌های ثبت‌شده فروشگاه
        </p>
      </div>

      {/* آمار کلی */}
      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {statCards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.title}
              className="rounded-2xl border border-border bg-white p-5"
            >
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm text-muted">{card.title}</p>
                  <p className="mt-3 text-xl font-bold">{card.value}</p>
                </div>

                <div className={`rounded-xl p-3 ${card.color}`}>
                  <Icon size={24} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* جستجو و فیلتر */}
      <div className="mb-6 grid gap-4 rounded-2xl border border-border bg-white p-5 sm:grid-cols-2">
        <Input
          label="جستجوی سفارش"
          placeholder="شماره سفارش یا شماره موبایل..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <Select
          label="فیلتر وضعیت سفارش"
          name="statusFilter"
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value)}
          options={[
            { value: "all", label: "همه سفارش‌ها" },
            { value: "pending", label: "در انتظار تأیید" },
            { value: "processing", label: "در حال پردازش" },
            { value: "shipped", label: "ارسال‌شده" },
            { value: "delivered", label: "تحویل‌شده" },
            { value: "cancelled", label: "لغوشده" },
          ]}
        />
      </div>

      <div className="mb-5 flex items-center justify-between">
        <h2 className="font-bold">لیست سفارش‌ها</h2>

        <span className="text-sm text-muted">
          {formatPrice(filteredOrders.length)} سفارش
        </span>
      </div>

      {filteredOrders.length === 0 ? (
        <div className="rounded-2xl border border-border bg-white p-10 text-center">
          <Package size={40} className="mx-auto mb-4 text-muted" />

          <p className="font-medium">سفارشی پیدا نشد</p>

          <p className="mt-2 text-sm text-muted">
            سفارش دیگری برای نمایش وجود ندارد.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredOrders.map((order) => {
            const address = order.address || {};

            const totalItems = (order.items || []).reduce(
              (total, item) => total + (item.quantity || 0),
              0,
            );

            const isCancelled = order.status === "cancelled";

            return (
              <div
                key={order.id}
                className="rounded-2xl border border-border bg-white p-5"
              >
                <div className="flex flex-col justify-between gap-4 sm:flex-row">
                  <div>
                    <p className="text-xs text-muted">شماره سفارش</p>

                    <p className="mt-1 font-semibold" dir="ltr">
                      {order.id}
                    </p>

                    <p className="mt-3 text-sm text-muted">
                      شناسه مشتری: {order.userId || "نامشخص"}
                    </p>

                    <p className="mt-1 text-sm text-muted">
                      تاریخ ثبت: {formatDate(order.createdAt)}
                    </p>

                    <p className="mt-1 text-sm text-muted">
                      تعداد محصولات: {formatPrice(totalItems)} عدد
                    </p>

                    <p className="mt-1 text-sm text-muted">
                      گیرنده: {address.recipient || "نامشخص"}
                    </p>

                    <p className="mt-1 text-sm text-muted">
                      شماره تماس: {address.phone || "نامشخص"}
                    </p>

                    <p className="mt-1 text-sm text-muted">
                      آدرس:{" "}
                      {[address.province, address.city, address.fullAddress]
                        .filter(Boolean)
                        .join("، ") || "نامشخص"}
                    </p>

                    <p className="mt-1 text-sm text-muted">
                      کد پستی: {address.postalCode || "نامشخص"}
                    </p>
                  </div>

                  <div className="flex flex-col gap-3 sm:items-end">
                    <p className="font-bold">
                      {formatPrice(
                        order.finalPrice ??
                          order.totalPrice + (order.shippingCost || 0),
                      )}{" "}
                      تومان
                    </p>

                    <div className="flex flex-wrap gap-2">
                      <Badge
                        variant={
                          orderStatusConfig[order.status]?.variant || "default"
                        }
                      >
                        {orderStatusConfig[order.status]?.label ||
                          order.status ||
                          "نامشخص"}
                      </Badge>

                      <Badge
                        variant={
                          paymentStatusConfig[order.paymentStatus]?.variant ||
                          "default"
                        }
                      >
                        {paymentStatusConfig[order.paymentStatus]?.label ||
                          order.paymentStatus ||
                          "نامشخص"}
                      </Badge>
                    </div>

                    <Link
                      to={`/orders/${order.id}`}
                      className="text-sm font-semibold text-primary hover:opacity-70"
                    >
                      مشاهده جزئیات سفارش
                    </Link>
                  </div>
                </div>

                <div className="mt-5 grid gap-4 border-t border-border pt-5 sm:grid-cols-2">
                  <Select
                    label="تغییر وضعیت سفارش"
                    name={`orderStatus-${order.id}`}
                    value={order.status}
                    disabled={isCancelled}
                    onChange={(event) =>
                      updateOrderStatus(order.id, event.target.value)
                    }
                    options={[
                      { value: "pending", label: "در انتظار تأیید" },
                      { value: "processing", label: "در حال پردازش" },
                      { value: "shipped", label: "ارسال‌شده" },
                      { value: "delivered", label: "تحویل‌شده" },
                      ...(isCancelled
                        ? [{ value: "cancelled", label: "لغوشده" }]
                        : order.status === "pending"
                          ? [{ value: "cancelled", label: "لغوشده" }]
                          : []),
                    ]}
                  />

                  <Select
                    label="تغییر وضعیت پرداخت"
                    name={`paymentStatus-${order.id}`}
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

                {isCancelled && (
                  <p className="mt-3 text-xs text-red-600">
                    سفارش لغو شده و امکان تغییر وضعیت آن وجود ندارد.
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default AdminOrdersPage;
