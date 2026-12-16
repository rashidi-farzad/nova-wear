import { useNavigate, useSearchParams } from "react-router";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";

import ProductCard from "../features/products/components/ProductCard";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import useProductStore from "../store/productStore";

function normalizeText(value) {
  return String(value || "")
    .trim()
    .toLowerCase()
    .replace(/ي/g, "ی")
    .replace(/ك/g, "ک");
}

function SearchPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const products = useProductStore((state) => state.products);

  const query = searchParams.get("q") || "";

  const [searchQuery, setSearchQuery] = useState(query);

  // جست‌وجوی محصولات
  const searchResults = useMemo(() => {
    const normalizedQuery = normalizeText(query);

    if (!normalizedQuery) return [];

    return (Array.isArray(products) ? products : []).filter((product) => {
      const searchableFields = [
        product.name,
        product.category,
        product.description,
        product.gender,
      ];

      return searchableFields.some((field) =>
        normalizeText(field).includes(normalizedQuery),
      );
    });
  }, [products, query]);

  // ثبت عبارت جست‌وجو
  const handleSearch = (event) => {
    event.preventDefault();

    const trimmedQuery = searchQuery.trim();

    if (!trimmedQuery) {
      navigate("/search");
      return;
    }

    navigate(`/search?q=${encodeURIComponent(trimmedQuery)}`);
  };

  return (
    <main className="py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h1 className="mb-2 text-2xl font-bold sm:text-3xl">نتایج جستجو</h1>

        <p className="mb-7 text-sm text-muted">
          {query
            ? `نتایج مربوط به عبارت «${query}»`
            : "عبارت موردنظر خود را جستجو کنید."}
        </p>

        <form
          onSubmit={handleSearch}
          className="mb-8 flex max-w-2xl items-center gap-2"
        >
          <Input
            key={query}
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="نام محصول موردنظر را وارد کنید..."
            className="flex-1"
          />

          <Button type="submit" disabled={!searchQuery.trim()}>
            <Search size={18} />
            جستجو
          </Button>
        </form>

        {!query.trim() ? (
          <div className="rounded-2xl bg-cream px-5 py-12 text-center">
            <Search size={36} className="mx-auto mb-3 text-muted" />

            <h2 className="mb-2 text-lg font-bold">دنبال چه محصولی هستید؟</h2>

            <p className="text-sm text-muted">
              نام محصول یا دسته‌بندی موردنظر را جستجو کنید.
            </p>
          </div>
        ) : searchResults.length > 0 ? (
          <>
            <p className="mb-5 text-sm text-muted">
              {searchResults.length} محصول پیدا شد.
            </p>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {searchResults.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onProductClick={(id) => navigate(`/products/${id}`)}
                />
              ))}
            </div>
          </>
        ) : (
          <div className="rounded-2xl bg-cream px-5 py-12 text-center">
            <h2 className="mb-2 text-lg font-bold">محصولی پیدا نشد</h2>

            <p className="text-sm text-muted">عبارت دیگری را امتحان کنید.</p>
          </div>
        )}
      </div>
    </main>
  );
}

export default SearchPage;
