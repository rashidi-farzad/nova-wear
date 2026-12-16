import { useMemo } from "react";

import ProductCard from "./ProductCard";
import useProductStore from "../../../store/productStore";

function SpecialProductsPage({ type, title, description }) {
  const products = useProductStore((state) => state.products);

  const specialProducts = useMemo(() => {
    const allProducts = Array.isArray(products) ? products : [];

    if (type === "sale") {
      return allProducts.filter((product) => {
        const price = Number(product.price);
        const salePrice = Number(product.salePrice);

        return (
          product.salePrice !== null &&
          product.salePrice !== undefined &&
          Number.isFinite(price) &&
          Number.isFinite(salePrice) &&
          salePrice > 0 &&
          salePrice < price
        );
      });
    }

    if (type === "new") {
      return [...allProducts].sort((a, b) => {
        const dateA = new Date(a.createdAt).getTime();
        const dateB = new Date(b.createdAt).getTime();

        if (Number.isFinite(dateA) && Number.isFinite(dateB)) {
          return dateB - dateA;
        }

        return (Number(b.id) || 0) - (Number(a.id) || 0);
      });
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
