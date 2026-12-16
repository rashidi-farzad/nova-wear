import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router";
import { MapPin, ShoppingBag, Truck, CreditCard } from "lucide-react";

import useCartStore from "../store/cartStore";
import useAuthStore from "../store/authStore";
import useOrderStore from "../store/orderStore";

import Container from "../components/ui/Container";
import Button from "../components/ui/Button";

function CheckoutPage() {
  const navigate = useNavigate();

  const items = useCartStore((state) => state.items);
  const clearCart = useCartStore((state) => state.clearCart);

  const user = useAuthStore((state) => state.user);
  const createOrder = useOrderStore((state) => state.createOrder);

  const addresses = Array.isArray(user?.addresses) ? user.addresses : [];

  const safeItems = useMemo(() => (Array.isArray(items) ? items : []), [items]);

  const [selectedAddressId, setSelectedAddressId] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // پیدا کردن آدرس انتخاب‌شده یا انتخاب آدرس پیش‌فرض
  const selectedAddress = addresses.find(
    (address) => String(address.id) === String(selectedAddressId),
  );

  const defaultAddress =
    addresses.find((address) => address.isDefault) || addresses[0];

  const activeAddress = selectedAddress || defaultAddress;

  // محاسبه اعتبار اقلام سبد خرید
  const isCartValid = safeItems.every((item) => {
    const price = Number(item.price);
    const quantity = Number(item.quantity);
    const stock = Number(item.stock);

    return (
      item.variantId !== undefined &&
      item.variantId !== null &&
      Number.isFinite(price) &&
      price >= 0 &&
      Number.isInteger(quantity) &&
      quantity > 0 &&
      Number.isFinite(stock) &&
      stock >= quantity
    );
  });

  // محاسبه مبلغ سفارش
  const totalPrice = useMemo(
    () =>
      safeItems.reduce(
        (total, item) => total + Number(item.price) * Number(item.quantity),
        0,
      ),
    [safeItems],
  );

  const totalQuantity = useMemo(
    () =>
      safeItems.reduce((total, item) => total + Number(item.quantity || 0), 0),
    [safeItems],
  );

  const shippingCost = 0;
  const finalPrice = totalPrice + shippingCost;

  // ثبت سفارش
  const handleSubmitOrder = () => {
    if (isSubmitting) return;

    if (!activeAddress || safeItems.length === 0 || !isCartValid) {
      return;
    }

    try {
      setIsSubmitting(true);

      const orderData = {
        userId: user?.id || user?.phone,
        items: [...safeItems],
        address: { ...activeAddress },
        totalPrice,
        shippingCost,
        finalPrice,
        paymentMethod: "online",
      };

      const newOrder = createOrder(orderData);

      if (!newOrder?.id) {
        throw new Error("ثبت سفارش با مشکل مواجه شد.");
      }

      clearCart();

      navigate(`/order-success/${newOrder.id}`);
    } catch (error) {
      console.error("Order creation failed:", error);
      setIsSubmitting(false);
    }
  };

  if (safeItems.length === 0) {
    return (
      <Container className="py-20 text-center">
        <ShoppingBag size={48} className="mx-auto mb-4 text-muted" />

        <h1 className="text-2xl font-bold">سبد خرید شما خالی است</h1>

        <p className="mt-3 text-muted">
          برای ثبت سفارش ابتدا محصولی به سبد خرید اضافه کنید.
        </p>

        <Link
          to="/products"
          className="mt-6 inline-flex items-center justify-center rounded-xl bg-brand px-6 py-3 text-sm font-medium text-white transition hover:bg-brand-light"
        >
          مشاهده محصولات
        </Link>
      </Container>
    );
  }

  return (
    <main className="py-12">
      <Container>
        <div className="mb-10">
          <h1 className="text-3xl font-bold">تکمیل سفارش</h1>

          <p className="mt-2 text-sm text-muted">
            اطلاعات سفارش خود را بررسی و تکمیل کنید.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="space-y-8 lg:col-span-2">
            {/* آدرس تحویل */}
            <section className="rounded-2xl border border-border p-6">
              <div className="mb-6 flex items-center gap-3">
                <MapPin size={22} />
                <h2 className="text-lg font-bold">آدرس تحویل سفارش</h2>
              </div>

              {addresses.length === 0 ? (
                <div className="rounded-xl bg-cream p-5">
                  <p className="font-medium">هنوز آدرسی ثبت نکرده‌اید.</p>

                  <Link
                    to="/profile"
                    className="mt-3 inline-block text-sm text-primary underline"
                  >
                    ثبت آدرس جدید
                  </Link>
                </div>
              ) : (
                <div className="space-y-3">
                  {addresses.map((address) => (
                    <label
                      key={address.id}
                      className={`flex cursor-pointer gap-3 rounded-xl border p-4 transition ${
                        String(activeAddress?.id) === String(address.id)
                          ? "border-primary bg-cream"
                          : "border-border"
                      }`}
                    >
                      <input
                        type="radio"
                        name="address"
                        value={address.id}
                        checked={
                          String(activeAddress?.id) === String(address.id)
                        }
                        onChange={() =>
                          setSelectedAddressId(String(address.id))
                        }
                        className="mt-1 accent-primary"
                      />

                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-bold">{address.title}</span>

                          {address.isDefault && (
                            <span className="rounded-full bg-white px-2 py-1 text-xs">
                              پیش‌فرض
                            </span>
                          )}
                        </div>

                        <p className="mt-2 text-sm text-muted">
                          {address.recipient} - {address.phone}
                        </p>

                        <p className="mt-1 text-sm text-muted">
                          {address.province}، {address.city}
                        </p>

                        <p className="mt-1 text-sm text-muted">
                          {address.fullAddress}
                        </p>

                        <p className="mt-1 text-sm text-muted">
                          کد پستی: {address.postalCode}
                        </p>
                      </div>
                    </label>
                  ))}
                </div>
              )}

              <Link
                to="/profile"
                className="mt-5 inline-block text-sm text-primary underline"
              >
                مدیریت آدرس‌ها
              </Link>
            </section>

            {/* روش ارسال */}
            <section className="rounded-2xl border border-border p-6">
              <div className="mb-4 flex items-center gap-3">
                <Truck size={22} />
                <h2 className="text-lg font-bold">روش ارسال</h2>
              </div>

              <div className="flex items-center justify-between rounded-xl border border-primary bg-cream p-4">
                <div>
                  <p className="font-medium">ارسال عادی</p>
                  <p className="mt-1 text-sm text-muted">
                    تحویل سفارش در بازه زمانی معمول
                  </p>
                </div>

                <span className="text-sm font-bold">رایگان</span>
              </div>
            </section>

            {/* روش پرداخت */}
            <section className="rounded-2xl border border-border p-6">
              <div className="mb-4 flex items-center gap-3">
                <CreditCard size={22} />
                <h2 className="text-lg font-bold">روش پرداخت</h2>
              </div>

              <div className="flex items-center gap-3 rounded-xl border border-primary bg-cream p-4">
                <input
                  type="radio"
                  checked
                  readOnly
                  className="accent-primary"
                />

                <div>
                  <p className="font-medium">پرداخت آنلاین</p>
                  <p className="mt-1 text-sm text-muted">
                    پرداخت از طریق درگاه بانکی
                  </p>
                </div>
              </div>
            </section>
          </div>

          {/* خلاصه سفارش */}
          <aside className="h-fit rounded-2xl border border-border p-6">
            <h2 className="mb-6 text-lg font-bold">خلاصه سفارش</h2>

            <div className="space-y-4">
              <div className="flex justify-between text-sm">
                <span className="text-muted">تعداد محصولات</span>
                <span>{totalQuantity} عدد</span>
              </div>

              <div className="flex justify-between text-sm">
                <span className="text-muted">جمع مبلغ محصولات</span>
                <span>{totalPrice.toLocaleString("fa-IR")} تومان</span>
              </div>

              <div className="flex justify-between text-sm">
                <span className="text-muted">هزینه ارسال</span>
                <span>رایگان</span>
              </div>

              <div className="border-t border-border pt-4">
                <div className="flex justify-between gap-3 font-bold">
                  <span>مبلغ قابل پرداخت</span>

                  <span className="text-primary">
                    {finalPrice.toLocaleString("fa-IR")} تومان
                  </span>
                </div>
              </div>
            </div>

            {!isCartValid && (
              <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-600">
                اطلاعات موجودی یا قیمت یکی از محصولات معتبر نیست. لطفاً سبد خرید
                خود را بررسی کنید.
              </p>
            )}

            <Button
              fullWidth
              className="mt-6"
              disabled={!activeAddress || !isCartValid || isSubmitting}
              onClick={handleSubmitOrder}
            >
              {isSubmitting ? "در حال ثبت سفارش..." : "ثبت سفارش"}
            </Button>

            <p className="mt-3 text-center text-xs text-muted">
              با ثبت سفارش، اطلاعات آن در حساب کاربری شما ذخیره می‌شود.
            </p>
          </aside>
        </div>
      </Container>
    </main>
  );
}

export default CheckoutPage;
