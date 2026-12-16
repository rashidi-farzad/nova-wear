import { useMemo, useState } from "react";
import { useSearchParams, useNavigate } from "react-router";

import Container from "../components/ui/Container";
import ProductCard from "../features/products/components/ProductCard";
import ProductFilters from "../features/products/components/ProductFilters";

import { products } from "../features/products/data/products";

function ProductsPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const initialCategory = searchParams.get("category") || "all";

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(initialCategory);
  const [sort, setSort] = useState("newest");
  const [onlyDiscounted, setOnlyDiscounted] = useState(false);
  const [wishlist, setWishlist] = useState([]);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Search
    if (search.trim()) {
      result = result.filter((product) =>
        product.name.toLowerCase().includes(search.trim().toLowerCase()),
      );
    }

    // Category
    if (category !== "all") {
      const categoryName = category === "women" ? "زنانه" : "مردانه";

      result = result.filter((product) =>
        product.category.includes(categoryName),
      );
    }

    // Discount
    if (onlyDiscounted) {
      result = result.filter(
        (product) => product.salePrice && product.salePrice < product.price,
      );
    }

    // Sorting
    if (sort === "price-asc") {
      result.sort(
        (a, b) => (a.salePrice || a.price) - (b.salePrice || b.price),
      );
    }

    if (sort === "price-desc") {
      result.sort(
        (a, b) => (b.salePrice || b.price) - (a.salePrice || a.price),
      );
    }

    return result;
  }, [search, category, sort, onlyDiscounted]);

  const handleWishlistToggle = (productId) => {
    setWishlist((previous) =>
      previous.includes(productId)
        ? previous.filter((id) => id !== productId)
        : [...previous, productId],
    );
  };

  return (
    <div className="py-10 sm:py-14">
      <Container>
        {/* Page Heading */}
        <div className="mb-8">
          <h1 className="text-3xl font-black">محصولات فروشگاه</h1>

          <p className="mt-3 text-sm text-muted">
            مجموعه‌ای از جدیدترین پوشاک زنانه و مردانه
          </p>
        </div>

        {/* Filters */}
        <ProductFilters
          search={search}
          onSearchChange={setSearch}
          category={category}
          onCategoryChange={setCategory}
          sort={sort}
          onSortChange={setSort}
          onlyDiscounted={onlyDiscounted}
          onDiscountChange={setOnlyDiscounted}
        />

        {/* Results */}
        <div className="mt-8">
          <p className="mb-5 text-sm text-muted">
            {filteredProducts.length} محصول پیدا شد
          </p>

          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-5 lg:grid-cols-4">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={{
                    ...product,
                    isWishlisted: wishlist.includes(product.id),
                  }}
                  onWishlistToggle={handleWishlistToggle}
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
                onClick={() => {
                  setSearch("");
                  setCategory("all");
                  setSort("newest");
                  setOnlyDiscounted(false);
                }}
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
