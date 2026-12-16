import { useMemo } from "react";
import { useSearchParams } from "react-router";

import ProductCard from "./ProductCard";
import ProductFilters from "./ProductFilters";

import useProductStore from "../../../store/productStore";

function normalizeText(value) {
  return String(value || "")
    .trim()
    .toLowerCase()
    .replace(/ي/g, "ی")
    .replace(/ك/g, "ک");
}

function CategoryProductsPage({ gender, title, description }) {
  const [searchParams, setSearchParams] = useSearchParams();

  const products = useProductStore((state) => state.products);

  const search = searchParams.get("q") || "";
  const sort = searchParams.get("sort") || "newest";
  const onlyDiscounted = searchParams.get("discount") === "true";

  const categoryProducts = useMemo(() => {
    let result = (Array.isArray(products) ? products : []).filter(
      (product) => product.gender === gender,
    );

    if (search.trim()) {
      const normalizedSearch = normalizeText(search);

      result = result.filter((product) =>
        [product.name, product.category, product.description].some((field) =>
          normalizeText(field).includes(normalizedSearch),
        ),
      );
    }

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

    if (sort === "newest") {
      result.sort((a, b) => {
        const dateA = new Date(a.createdAt).getTime();
        const dateB = new Date(b.createdAt).getTime();

        if (Number.isFinite(dateA) && Number.isFinite(dateB)) {
          return dateB - dateA;
        }

        return Number(b.id) - Number(a.id);
      });
    } else if (sort === "price-asc") {
      result.sort(
        (a, b) =>
          Number(a.salePrice || a.price) - Number(b.salePrice || b.price),
      );
    } else if (sort === "price-desc") {
      result.sort(
        (a, b) =>
          Number(b.salePrice || b.price) - Number(a.salePrice || a.price),
      );
    }

    return result;
  }, [products, gender, search, sort, onlyDiscounted]);

  const handleFilterChange = (key, value) => {
    const nextParams = new URLSearchParams(searchParams);

    if (value) {
      nextParams.set(key, value);
    } else {
      nextParams.delete(key);
    }

    setSearchParams(nextParams);
  };

  const handleClearFilters = () => {
    setSearchParams({});
  };

  return (
    <main className="py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <h1 className="mb-3 text-3xl font-bold">{title}</h1>
          <p className="text-sm text-muted">{description}</p>
        </div>

        <ProductFilters
          search={search}
          onSearchChange={(value) => handleFilterChange("q", value)}
          category={gender}
          onCategoryChange={() => {}}
          showCategory={false}
          sort={sort}
          onSortChange={(value) => handleFilterChange("sort", value)}
          onlyDiscounted={onlyDiscounted}
          onDiscountChange={(value) =>
            handleFilterChange("discount", value ? "true" : "")
          }
        />

        <div className="mt-8">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-muted">
              {categoryProducts.length} محصول پیدا شد
            </p>

            {(search || sort !== "newest" || onlyDiscounted) && (
              <button
                type="button"
                onClick={handleClearFilters}
                className="text-sm font-semibold text-primary hover:opacity-70"
              >
                پاک کردن فیلترها
              </button>
            )}
          </div>

          {categoryProducts.length > 0 ? (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {categoryProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl bg-cream px-5 py-12 text-center">
              <h2 className="mb-2 text-lg font-bold">محصولی پیدا نشد</h2>

              <p className="text-sm text-muted">
                فیلترها را تغییر بده یا دوباره تلاش کن.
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
      </div>
    </main>
  );
}

export default CategoryProductsPage;
