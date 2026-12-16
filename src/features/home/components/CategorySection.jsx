import { ArrowLeft } from "lucide-react";
import { Link } from "react-router";

import Container from "../../../components/ui/Container";
import SectionHeading from "../../../components/ui/SectionHeading";

const categories = [
  {
    id: 1,
    title: "پوشاک زنانه",
    subtitle: "انتخابی برای استایل متفاوت",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=900",
    href: "/products?category=women",
  },
  {
    id: 2,
    title: "پوشاک مردانه",
    subtitle: "سادگی در کنار جذابیت",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=900",
    href: "/products?category=men",
  },
];

function CategorySection() {
  return (
    <section className="py-12 sm:py-16">
      <Container>
        <SectionHeading
          title="دسته‌بندی محصولات"
          description="استایل مورد علاقه‌ات را انتخاب کن."
        />

        <div className="mt-7 grid gap-5 sm:grid-cols-2">
          {categories.map((category) => (
            <Link
              key={category.id}
              to={category.href}
              className="group relative min-h-[300px] overflow-hidden rounded-2xl bg-cream-dark sm:min-h-[400px]"
            >
              <img
                src={category.image}
                alt={category.title}
                className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

              <div className="absolute bottom-7 right-7 text-white">
                <h3 className="text-2xl font-bold">{category.title}</h3>

                <p className="mt-2 text-sm text-white/80">
                  {category.subtitle}
                </p>

                <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium">
                  مشاهده محصولات
                  <ArrowLeft size={17} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default CategorySection;
