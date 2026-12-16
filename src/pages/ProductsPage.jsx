import { useMemo, useState } from "react";
import { useSearchParams, useNavigate } from "react-router";

import Container from "../components/ui/Container";
import ProductCard from "../features/products/components/ProductCard";
import ProductFilters from "../features/products/components/ProductFilters";
import useProductStore from "../store/productStore";

function normalizeText(value) {
  return String(value || "")
    .trim()
    .toLowerCase()
    .replace(/ي/g, "ی")
    .replace(/ك/g, "ک");
}

function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const products = useProductStore((state) => state.products);

  const category = searchParams.get("category") || "all";

  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("newest");
  const [onlyDiscounted, setOnlyDiscounted] = useState(false);

  const handleCategoryChange = (newCategory) => {
    const nextParams = new URLSearchParams(searchParams);

    if (newCategory === "all") {
      nextParams.delete("category");
    } else {
      nextParams.set("category", newCategory);
    }

    setSearchParams(nextParams, { replace: true });
  };

  const filteredProducts = useMemo(() => {
    let result = Array.isArray(products) ? [...products] : [];

    // Search
    if (search.trim()) {
      const normalizedSearch = normalizeText(search);

      result = result.filter((product) => {
        const searchableFields = [
          product.name,
          product.category,
          product.description,
        ];

        return searchableFields.some((field) =>
          normalizeText(field).includes(normalizedSearch),
        );
      });
    }

    // Category
    if (category !== "all") {
      const categoryName = category === "women" ? "زنانه" : "مردانه";

      result = result.filter((product) => {
        return (
          product.gender === category ||
          normalizeText(product.category).includes(categoryName)
        );
      });
    }

    // Discount
    if (onlyDiscounted) {
      result = result.filter((product) => {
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

    // Sorting
    if (sort === "newest") {
      result.sort((a, b) => {
        const dateA = new Date(a.createdAt).getTime();
        const dateB = new Date(b.createdAt).getTime();

        if (Number.isFinite(dateA) && Number.isFinite(dateB)) {
          return dateB - dateA;
        }

        return Number(b.id) - Number(a.id);
      });
    }

    if (sort === "price-asc") {
      result.sort(
        (a, b) =>
          Number(a.salePrice || a.price) - Number(b.salePrice || b.price),
      );
    }

    if (sort === "price-desc") {
      result.sort(
        (a, b) =>
          Number(b.salePrice || b.price) - Number(a.salePrice || a.price),
      );
    }

    return result;
  }, [products, search, category, sort, onlyDiscounted]);

  const handleClearFilters = () => {
    setSearch("");
    setSort("newest");
    setOnlyDiscounted(false);
    setSearchParams({}, { replace: true });
  };

  return (
    <div className="py-10 sm:py-14">
      <Container>
        <div className="mb-8">
          <h1 className="text-3xl font-black">محصولات فروشگاه</h1>

          <p className="mt-3 text-sm text-muted">
            مجموعه‌ای از جدیدترین پوشاک زنانه و مردانه
          </p>
        </div>

        <ProductFilters
          search={search}
          onSearchChange={setSearch}
          category={category}
          onCategoryChange={handleCategoryChange}
          sort={sort}
          onSortChange={setSort}
          onlyDiscounted={onlyDiscounted}
          onDiscountChange={setOnlyDiscounted}
        />

        <div className="mt-8">
          <p className="mb-5 text-sm text-muted">
            {filteredProducts.length} محصول پیدا شد
          </p>

          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-5 lg:grid-cols-4">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onProductClick={(id) => navigate(`/products/${id}`)}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-border bg-white py-20 text-center">
              <h2 className="text-lg font-bold">محصولی پیدا نشد!</h2>

              <p className="mt-3 text-sm text-muted">
                فیلترها یا عبارت جستجو را تغییر بده.
              </p>

              <button
                type="button"
                onClick={handleClearFilters}
                className="mt-5 text-sm font-bold underline"
              >
                پاک کردن فیلترها
              </button>
            </div>
          )}
        </div>
      </Container>
    </div>
  );
}

export default ProductsPage;
