import { ArrowLeft } from "lucide-react";
import { Link } from "react-router";

import Container from "../../../components/ui/Container";

function HeroSection() {
  return (
    <section className="py-5 sm:py-8">
      <Container>
        <div className="relative min-h-[480px] overflow-hidden rounded-3xl bg-[#e8e2d9] sm:min-h-[550px]">
          <img
            src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=1800"
            alt="استایل جدید پوشاک"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />

          <div className="absolute inset-0 bg-gradient-to-l from-black/60 via-black/20 to-transparent" />

          <div className="relative z-10 flex min-h-[480px] items-center px-6 py-12 sm:min-h-[550px] sm:px-14 lg:px-20">
            <div className="max-w-xl text-white">
              <span className="text-sm font-medium tracking-wide text-white/80">
                COLLECTION 2026
              </span>

              <h1 className="mt-5 text-4xl font-black leading-[1.5] sm:text-5xl lg:text-6xl">
                استایل خودت را
                <br />
                متفاوت بساز
              </h1>

              <p className="mt-5 max-w-md text-sm leading-8 text-white/85 sm:text-base">
                جدیدترین انتخاب‌ها برای استایل روزمره، با ترکیبی از سادگی، کیفیت
                و طراحی مدرن.
              </p>

              <Link
                to="/products"
                className="mt-8 inline-flex items-center gap-3 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-brand transition hover:bg-cream"
              >
                مشاهده محصولات
                <ArrowLeft size={18} />
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default HeroSection;
