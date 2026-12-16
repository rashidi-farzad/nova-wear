import { useMemo } from "react";
import { useSearchParams } from "react-router";

import ProductCard from "./ProductCard";
import ProductFilters from "./ProductFilters";

import useProductStore from "../../../store/productStore";

function CategoryProductsPage({ gender, title, description }) {
  const [searchParams, setSearchParams] = useSearchParams();

  const products = useProductStore((state) => state.products);

  const search = searchParams.get("q") || "";
  const sort = searchParams.get("sort") || "newest";
  const onlyDiscounted = searchParams.get("discount") === "true";

  const categoryProducts = useMemo(() => {
    let result = products.filter((product) => product.gender === gender);

    if (search.trim()) {
      const normalizedSearch = search.trim().toLowerCase();

      result = result.filter(
        (product) =>
          product.name.toLowerCase().includes(normalizedSearch) ||
          product.category.toLowerCase().includes(normalizedSearch),
      );
    }

    if (onlyDiscounted) {
      result = result.filter(
        (product) => product.salePrice && product.salePrice < product.price,
      );
    }

    if (sort === "newest") {
      result.sort((a, b) => b.id - a.id);
    } else if (sort === "price-asc") {
      result.sort(
        (a, b) => (a.salePrice || a.price) - (b.salePrice || b.price),
      );
    } else if (sort === "price-desc") {
      result.sort(
        (a, b) => (b.salePrice || b.price) - (a.salePrice || a.price),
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
          sort={sort}
          onSortChange={(value) => handleFilterChange("sort", value)}
          onlyDiscounted={onlyDiscounted}
          onDiscountChange={(value) =>
            handleFilterChange("discount", value ? "true" : "")
          }
        />

        {categoryProducts.length > 0 ? (
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {categoryProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-2xl bg-cream px-5 py-12 text-center">
            <h2 className="mb-2 text-lg font-bold">محصولی پیدا نشد</h2>
            <p className="text-sm text-muted">
              فیلترها را تغییر بده یا دوباره تلاش کن.
            </p>
          </div>
        )}
      </div>
    </main>
  );
}

export default CategoryProductsPage;
