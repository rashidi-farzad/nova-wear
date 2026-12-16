import { useNavigate } from "react-router";

import Container from "../../../components/ui/Container";
import SectionHeading from "../../../components/ui/SectionHeading";
import ProductCard from "../../products/components/ProductCard";
import useProductStore from "../../../store/productStore";

function FeaturedProducts() {
  const navigate = useNavigate();

  const products = useProductStore((state) => state.products);

  return (
    <section className="py-12 sm:py-16">
      <Container>
        <SectionHeading
          title="جدیدترین محصولات"
          description="جدیدترین انتخاب‌های فروشگاه را ببین."
          actionText="مشاهده همه"
          onAction={() => navigate("/products")}
        />

        <div className="mt-7 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-5 lg:grid-cols-4">
          {products
            .slice()
            .sort((a, b) => b.id - a.id)
            .slice(0, 4)
            .map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onProductClick={(id) => navigate(`/products/${id}`)}
              />
            ))}
        </div>
      </Container>
    </section>
  );
}

export default FeaturedProducts;
