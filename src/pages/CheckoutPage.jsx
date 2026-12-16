import { useState } from "react";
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

  const addresses = user?.addresses || [];

  const [selectedAddressId, setSelectedAddressId] = useState(
    addresses.find((address) => address.isDefault)?.id || "",
  );

  const totalPrice = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  const shippingCost = 0;
  const finalPrice = totalPrice + shippingCost;

  const selectedAddress = addresses.find(
    (address) => address.id === selectedAddressId,
  );

  const handleSubmitOrder = () => {
    if (!selectedAddress || items.length === 0) {
      return;
    }

    const orderData = {
      userId: user?.id || user?.phone,
      items: [...items],
      address: { ...selectedAddress },
      totalPrice,
      shippingCost,
      finalPrice,
      paymentMethod: "online",
    };

    const newOrder = createOrder(orderData);

    clearCart();

    navigate(`/order-success/${newOrder.id}`);
  };

  if (items.length === 0) {
    return (
      <Container className="py-20 text-center">
        <ShoppingBag size={48} className="mx-auto mb-4 text-muted" />

        <h1 className="text-2xl font-bold">سبد خرید شما خالی است</h1>

        <p className="mt-3 text-muted">
          برای ثبت سفارش ابتدا محصولی به سبد خرید اضافه کنید.
        </p>

        <Link to="/products" className="mt-6 inline-block">
          <Button>مشاهده محصولات</Button>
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
                        selectedAddressId === address.id
                          ? "border-primary bg-cream"
                          : "border-border"
                      }`}
                    >
                      <input
                        type="radio"
                        name="address"
                        value={address.id}
                        checked={selectedAddressId === address.id}
                        onChange={() => setSelectedAddressId(address.id)}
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

                <span>
                  {items.reduce((total, item) => total + item.quantity, 0)} عدد
                </span>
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

            <Button
              block
              className="mt-6"
              disabled={!selectedAddress}
              onClick={handleSubmitOrder}
            >
              ثبت سفارش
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
