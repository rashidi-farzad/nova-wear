import { ArrowLeft } from "lucide-react";
import { Link } from "react-router";

import Container from "../../../components/ui/Container";

function PromoBanner() {
  return (
    <section className="py-10">
      <Container>
        <div className="relative overflow-hidden rounded-3xl bg-[#252525] px-7 py-12 text-white sm:px-14 sm:py-16">
          <div className="relative z-10 max-w-xl">
            <span className="text-sm text-white/60">SPECIAL OFFER</span>

            <h2 className="mt-4 text-3xl font-black leading-relaxed sm:text-4xl">
              انتخاب‌های خاص،
              <br />
              با قیمت‌های متفاوت
            </h2>

            <p className="mt-4 text-sm leading-7 text-white/70">
              مجموعه محصولات تخفیف‌دار فروشگاه را از دست نده.
            </p>

            <Link
              to="/products?sort=discount"
              className="mt-7 inline-flex items-center gap-3 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-brand transition hover:bg-cream"
            >
              مشاهده تخفیف‌ها
              <ArrowLeft size={18} />
            </Link>
          </div>

          <div className="pointer-events-none absolute -left-20 -top-32 size-96 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -left-10 -top-20 size-72 rounded-full border border-white/10" />
        </div>
      </Container>
    </section>
  );
}

export default PromoBanner;
