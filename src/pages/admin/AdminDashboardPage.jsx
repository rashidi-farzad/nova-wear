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
} from "lucide-react";

import Container from "../../components/ui/Container";

import useProductStore from "../../store/productStore";
import useOrderStore from "../../store/orderStore";

function formatNumber(value) {
  return new Intl.NumberFormat("fa-IR").format(value);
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

    return {
      totalProducts: products.length,
      totalOrders: orders.length,
      totalStock,
      pendingOrders,
    };
  }, [products, orders]);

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

      <section>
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
    </Container>
  );
}

export default AdminDashboardPage;
