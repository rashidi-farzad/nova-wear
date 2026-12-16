import { Link } from "react-router";
import { ShoppingBag, Trash2, Plus, Minus } from "lucide-react";

import Container from "../components/ui/Container";
import Button from "../components/ui/Button";

import useCartStore from "../store/cartStore";

function formatPrice(price) {
  return new Intl.NumberFormat("fa-IR").format(price);
}

function CartPage() {
  const items = useCartStore((state) => state.items);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);

  const totalPrice = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  const totalQuantity = items.reduce((total, item) => total + item.quantity, 0);

  if (items.length === 0) {
    return (
      <div className="py-16">
        <Container>
          <div className="flex min-h-[50vh] flex-col items-center justify-center text-center">
            <ShoppingBag size={55} className="text-muted" />

            <h1 className="mt-6 text-2xl font-bold">سبد خرید شما خالی است</h1>

            <p className="mt-3 text-sm text-muted">
              هنوز محصولی به سبد خرید اضافه نکرده‌اید.
            </p>

            <Link to="/products" className="mt-7">
              <Button>مشاهده محصولات</Button>
            </Link>
          </div>
        </Container>
      </div>
    );
  }

  return (
    <div className="py-10 sm:py-14">
      <Container>
        <div className="mb-8">
          <h1 className="text-3xl font-black">سبد خرید</h1>

          <p className="mt-3 text-sm text-muted">
            {formatPrice(totalQuantity)} عدد محصول در سبد خرید شما
          </p>
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-[1fr_350px]">
          {/* Cart Items */}
          <div className="space-y-4">
            {items.map((item) => (
              <div
                key={item.variantId}
                className="flex gap-4 rounded-2xl border border-border bg-white p-4"
              >
                <Link
                  to={`/products/${item.productId}`}
                  className="size-28 shrink-0 overflow-hidden rounded-xl bg-cream-dark sm:size-36"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-cover"
                  />
                </Link>

                <div className="flex min-w-0 flex-1 flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <Link
                          to={`/products/${item.productId}`}
                          className="font-bold hover:underline"
                        >
                          {item.name}
                        </Link>

                        <p className="mt-2 text-xs text-muted">
                          رنگ: {item.color}
                        </p>

                        <p className="mt-1 text-xs text-muted">
                          سایز: {item.size}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeItem(item.variantId)}
                        aria-label="حذف محصول"
                        className="rounded-lg p-2 text-muted transition hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center overflow-hidden rounded-lg border border-border">
                      <button
                        type="button"
                        disabled={item.quantity <= 1}
                        onClick={() =>
                          updateQuantity(item.variantId, item.quantity - 1)
                        }
                        className="p-2 disabled:opacity-30"
                      >
                        <Minus size={15} />
                      </button>

                      <span className="min-w-8 text-center text-sm">
                        {formatPrice(item.quantity)}
                      </span>

                      <button
                        type="button"
                        disabled={item.quantity >= item.stock}
                        onClick={() =>
                          updateQuantity(item.variantId, item.quantity + 1)
                        }
                        className="p-2 disabled:opacity-30"
                      >
                        <Plus size={15} />
                      </button>
                    </div>

                    <p className="text-sm font-bold">
                      {formatPrice(item.price * item.quantity)}
                      <span className="mr-1 text-xs font-normal text-muted">
                        تومان
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="rounded-2xl border border-border bg-white p-5 lg:sticky lg:top-28">
            <h2 className="text-lg font-bold">خلاصه سفارش</h2>

            <div className="mt-6 space-y-4 text-sm">
              <div className="flex justify-between">
                <span className="text-muted">تعداد محصولات</span>

                <span>{formatPrice(totalQuantity)}</span>
              </div>

              <div className="flex justify-between">
                <span className="text-muted">جمع مبلغ محصولات</span>

                <span>{formatPrice(totalPrice)} تومان</span>
              </div>

              <div className="border-t border-border pt-4">
                <div className="flex justify-between font-bold">
                  <span>مبلغ قابل پرداخت</span>

                  <span>{formatPrice(totalPrice)} تومان</span>
                </div>
              </div>
            </div>

            <Link to="/checkout" className="mt-7 block">
              <Button fullWidth size="lg">
                ادامه و تکمیل سفارش
              </Button>
            </Link>

            <p className="mt-3 text-center text-xs text-muted">
              برای نهایی کردن خرید، اطلاعات ارسال را تکمیل کنید.
            </p>

            <Link
              to="/products"
              className="mt-5 block text-center text-sm text-muted hover:text-brand"
            >
              ادامه خرید
            </Link>
          </div>
        </div>
      </Container>
    </div>
  );
}

export default CartPage;
