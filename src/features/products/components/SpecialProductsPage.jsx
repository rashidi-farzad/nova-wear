import { useMemo } from "react";

import ProductCard from "./ProductCard";
import useProductStore from "../../../store/productStore";

function SpecialProductsPage({ type, title, description }) {
  const products = useProductStore((state) => state.products);

  const specialProducts = useMemo(() => {
    if (type === "sale") {
      return products.filter(
        (product) => product.salePrice && product.salePrice < product.price,
      );
    }

    if (type === "new") {
      return [...products].sort((a, b) => b.id - a.id);
    }

    return [];
  }, [products, type]);

  return (
    <main className="py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <h1 className="mb-3 text-3xl font-bold">{title}</h1>
          <p className="text-sm text-muted">{description}</p>
        </div>

        {specialProducts.length > 0 ? (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {specialProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl bg-cream px-5 py-12 text-center">
            <h2 className="mb-2 text-lg font-bold">
              محصولی برای نمایش وجود ندارد
            </h2>
            <p className="text-sm text-muted">
              در حال حاضر محصولی در این بخش موجود نیست.
            </p>
          </div>
        )}
      </div>
    </main>
  );
}

export default SpecialProductsPage;
