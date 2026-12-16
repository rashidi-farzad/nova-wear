import { Link, useParams } from "react-router";
import { CheckCircle2, Package, ShoppingBag } from "lucide-react";

import Container from "../components/ui/Container";
import Button from "../components/ui/Button";

import useOrderStore from "../store/orderStore";

function formatPrice(price) {
  return new Intl.NumberFormat("fa-IR").format(price);
}

function OrderSuccessPage() {
  const { orderId } = useParams();

  const order = useOrderStore((state) =>
    state.orders.find((item) => item.id === orderId),
  );

  if (!order) {
    return (
      <Container className="py-20 text-center">
        <Package size={48} className="mx-auto mb-4 text-muted" />

        <h1 className="text-2xl font-bold">سفارش موردنظر پیدا نشد</h1>

        <p className="mt-3 text-sm text-muted">
          ممکن است سفارش حذف شده باشد یا شناسه آن معتبر نباشد.
        </p>

        <Link to="/products" className="mt-6 inline-block">
          <Button>مشاهده محصولات</Button>
        </Link>
      </Container>
    );
  }

  return (
    <main className="py-16">
      <Container>
        <div className="mx-auto max-w-2xl rounded-2xl border border-border bg-white p-8 text-center sm:p-10">
          <CheckCircle2 size={64} className="mx-auto text-green-600" />

          <h1 className="mt-6 text-2xl font-black">
            سفارش شما با موفقیت ثبت شد!
          </h1>

          <p className="mt-3 text-sm leading-7 text-muted">
            سفارش شما در سیستم ثبت شده است. اطلاعات سفارش را می‌توانید در ادامه
            مشاهده کنید.
          </p>

          <div className="mt-8 rounded-xl bg-cream p-5 text-right">
            <div className="flex justify-between gap-3 text-sm">
              <span className="text-muted">شماره سفارش</span>

              <span className="font-bold" dir="ltr">
                {order.id}
              </span>
            </div>

            <div className="mt-4 flex justify-between gap-3 text-sm">
              <span className="text-muted">مبلغ سفارش</span>

              <span className="font-bold">
                {formatPrice(order.finalPrice)} تومان
              </span>
            </div>

            <div className="mt-4 flex justify-between gap-3 text-sm">
              <span className="text-muted">وضعیت سفارش</span>

              <span className="font-bold">در انتظار تأیید</span>
            </div>

            <div className="mt-4 flex justify-between gap-3 text-sm">
              <span className="text-muted">وضعیت پرداخت</span>

              <span className="font-bold">پرداخت نشده</span>
            </div>
          </div>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link to="/profile">
              <Button variant="outline" block>
                مشاهده حساب کاربری
              </Button>
            </Link>

            <Link to="/products">
              <Button block>
                <ShoppingBag size={18} />
                ادامه خرید
              </Button>
            </Link>
          </div>
        </div>
      </Container>
    </main>
  );
}

export default OrderSuccessPage;
