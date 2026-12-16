import { useMemo } from "react";
import { Link } from "react-router";
import {
  Package,
  ShoppingCart,
  Warehouse,
  Clock,
  ArrowLeft,
  Plus,
  ClipboardList,
  AlertTriangle,
  CheckCircle,
} from "lucide-react";

import Container from "../../components/ui/Container";
import Badge from "../../components/ui/Badge";

import useProductStore from "../../store/productStore";
import useOrderStore from "../../store/orderStore";

function formatNumber(value) {
  return new Intl.NumberFormat("fa-IR").format(value);
}

function formatPrice(value) {
  return `${formatNumber(value)} تومان`;
}

function formatDate(value) {
  if (!value) return "نامشخص";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "نامشخص";

  return new Intl.DateTimeFormat("fa-IR", {
    dateStyle: "medium",
  }).format(date);
}

function AdminDashboardPage() {
  const products = useProductStore((state) => state.products);
  const orders = useOrderStore((state) => state.orders);

  const stats = useMemo(() => {
    const totalStock = products.reduce(
      (total, product) =>
        total +
        product.variants.reduce(
          (variantTotal, variant) => variantTotal + variant.stock,
          0,
        ),
      0,
    );

    const pendingOrders = orders.filter(
      (order) => order.status === "pending",
    ).length;

    const lowStockVariants = products.flatMap((product) =>
      product.variants
        .filter((variant) => variant.stock <= 5)
        .map((variant) => ({
          productId: product.id,
          variantId: variant.id,
          productName: product.name,
          color: variant.color,
          size: variant.size,
          stock: variant.stock,
        })),
    );

    return {
      totalProducts: products.length,
      totalOrders: orders.length,
      totalStock,
      pendingOrders,
      lowStockVariants,
    };
  }, [products, orders]);

  const recentOrders = useMemo(() => {
    return [...orders]
      .sort(
        (a, b) =>
          new Date(b.createdAt || 0).getTime() -
          new Date(a.createdAt || 0).getTime(),
      )
      .slice(0, 5);
  }, [orders]);

  const statCards = [
    {
      title: "کل محصولات",
      value: stats.totalProducts,
      icon: Package,
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "کل سفارش‌ها",
      value: stats.totalOrders,
      icon: ShoppingCart,
      color: "bg-purple-50 text-purple-600",
    },
    {
      title: "مجموع موجودی انبار",
      value: stats.totalStock,
      icon: Warehouse,
      color: "bg-green-50 text-green-600",
    },
    {
      title: "در انتظار پردازش",
      value: stats.pendingOrders,
      icon: Clock,
      color: "bg-orange-50 text-orange-600",
    },
  ];

  const quickLinks = [
    {
      title: "مدیریت محصولات",
      description: "مشاهده، ثبت، ویرایش و حذف محصولات",
      href: "/admin/products",
      icon: Package,
    },
    {
      title: "افزودن محصول جدید",
      description: "ثبت محصول و تعریف تنوع‌های آن",
      href: "/admin/products/new",
      icon: Plus,
    },
    {
      title: "مدیریت سفارش‌ها",
      description: "مشاهده و به‌روزرسانی وضعیت سفارش‌ها",
      href: "/admin/orders",
      icon: ClipboardList,
    },
    {
      title: "مدیریت موجودی",
      description: "کنترل موجودی رنگ‌ها و سایزهای محصولات",
      href: "/admin/inventory",
      icon: Warehouse,
    },
  ];

  return (
    <Container className="py-10">
      <div className="mb-10">
        <p className="mb-2 text-sm text-muted">پنل مدیریت NOVA Wear</p>
        <h1 className="text-2xl font-bold">داشبورد مدیریت</h1>
        <p className="mt-2 text-sm text-muted">
          خلاصه‌ای از وضعیت فروشگاه و دسترسی سریع به بخش‌های مدیریتی.
        </p>
      </div>

      <div className="mb-10 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statCards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.title}
              className="rounded-2xl border border-gray-200 bg-white p-5"
            >
              <div className="mb-5 flex items-center justify-between">
                <span className="text-sm text-muted">{card.title}</span>

                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-xl ${card.color}`}
                >
                  <Icon size={22} />
                </div>
              </div>

              <p className="text-2xl font-bold">{formatNumber(card.value)}</p>
            </div>
          );
        })}
      </div>

      <section className="mb-10">
        <div className="mb-5">
          <h2 className="text-lg font-bold">دسترسی سریع</h2>
          <p className="mt-1 text-sm text-muted">
            برای مدیریت بخش‌های مختلف فروشگاه وارد یکی از قسمت‌ها شو.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {quickLinks.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                to={item.href}
                className="group flex items-center justify-between rounded-2xl border border-gray-200 bg-white p-5 transition hover:border-brand hover:shadow-sm"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-cream text-brand">
                    <Icon size={23} />
                  </div>

                  <div>
                    <h3 className="font-semibold">{item.title}</h3>
                    <p className="mt-1 text-sm text-muted">
                      {item.description}
                    </p>
                  </div>
                </div>

                <ArrowLeft
                  size={20}
                  className="shrink-0 text-muted transition group-hover:-translate-x-1 group-hover:text-brand"
                />
              </Link>
            );
          })}
        </div>
      </section>

      <section className="mb-10">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold">آخرین سفارش‌ها</h2>
            <p className="mt-1 text-sm text-muted">پنج سفارش اخیر فروشگاه</p>
          </div>

          <Link
            to="/admin/orders"
            className="text-sm font-medium text-brand hover:underline"
          >
            مشاهده همه
          </Link>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white">
          {recentOrders.length === 0 ? (
            <p className="py-12 text-center text-sm text-muted">
              هنوز سفارشی ثبت نشده است.
            </p>
          ) : (
            <table className="w-full min-w-[600px] text-right">
              <thead className="bg-cream text-sm text-muted">
                <tr>
                  <th className="px-5 py-4 font-medium">شماره سفارش</th>
                  <th className="px-5 py-4 font-medium">تاریخ</th>
                  <th className="px-5 py-4 font-medium">مبلغ</th>
                  <th className="px-5 py-4 font-medium">وضعیت</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {recentOrders.map((order) => (
                  <tr key={order.id}>
                    <td className="px-5 py-4 text-sm font-medium">
                      <Link to={`/admin/orders`} className="hover:text-brand">
                        #{order.id}
                      </Link>
                    </td>

                    <td className="px-5 py-4 text-sm text-muted">
                      {formatDate(order.createdAt)}
                    </td>

                    <td className="px-5 py-4 text-sm">
                      {formatPrice(order.finalPrice ?? order.totalPrice ?? 0)}
                    </td>

                    <td className="px-5 py-4">
                      <Badge
                        variant={
                          order.status === "delivered"
                            ? "success"
                            : order.status === "cancelled"
                              ? "danger"
                              : "default"
                        }
                      >
                        {order.status === "pending"
                          ? "در انتظار پردازش"
                          : order.status === "processing"
                            ? "در حال پردازش"
                            : order.status === "shipped"
                              ? "ارسال شده"
                              : order.status === "delivered"
                                ? "تحویل شده"
                                : order.status === "cancelled"
                                  ? "لغو شده"
                                  : order.status}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </section>

      <section>
        <div className="mb-5">
          <h2 className="text-lg font-bold">هشدار موجودی انبار</h2>
          <p className="mt-1 text-sm text-muted">
            تنوع‌هایی که موجودی آن‌ها ۵ عدد یا کمتر است.
          </p>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white">
          {stats.lowStockVariants.length === 0 ? (
            <div className="flex items-center gap-3 p-6 text-sm text-muted">
              <CheckCircle size={20} className="text-green-600" />
              موجودی تمام محصولات در وضعیت مناسبی قرار دارد.
            </div>
          ) : (
            <div className="divide-y divide-gray-100">
              {stats.lowStockVariants.slice(0, 5).map((variant) => (
                <div
                  key={`${variant.productId}-${variant.variantId}`}
                  className="flex flex-wrap items-center justify-between gap-3 p-5"
                >
                  <div>
                    <p className="font-medium">{variant.productName}</p>
                    <p className="mt-1 text-sm text-muted">
                      {variant.color} / {variant.size}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    {variant.stock === 0 ? (
                      <Badge variant="danger">ناموجود</Badge>
                    ) : (
                      <Badge variant="discount">موجودی کم</Badge>
                    )}

                    <span className="text-sm font-bold">
                      {formatNumber(variant.stock)} عدد
                    </span>
                  </div>
                </div>
              ))}

              <Link
                to="/admin/inventory"
                className="flex items-center justify-center gap-2 p-4 text-sm font-medium text-brand hover:bg-cream"
              >
                <AlertTriangle size={17} />
                مشاهده و مدیریت موجودی
                <ArrowLeft size={17} />
              </Link>
            </div>
          )}
        </div>
      </section>
    </Container>
  );
}

export default AdminDashboardPage;
