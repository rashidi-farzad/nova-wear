import { useNavigate, useSearchParams } from "react-router";
import { useEffect, useMemo, useState } from "react";
import { Search } from "lucide-react";

import ProductCard from "../features/products/components/ProductCard";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import useProductStore from "../store/productStore";

function SearchPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const products = useProductStore((state) => state.products);

  const query = searchParams.get("q") || "";

  const [searchQuery, setSearchQuery] = useState(query);

  // Sync input with URL query
  useEffect(() => {
    setSearchQuery(query);
  }, [query]);

  // Search products
  const searchResults = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    if (!normalizedQuery) return [];

    return products.filter((product) => {
      return (
        product.name.toLowerCase().includes(normalizedQuery) ||
        product.category.toLowerCase().includes(normalizedQuery) ||
        product.description?.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [products, query]);

  const handleSearch = (event) => {
    event.preventDefault();

    if (!searchQuery.trim()) return;

    navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
  };

  return (
    <main className="py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h1 className="mb-2 text-2xl font-bold sm:text-3xl">نتایج جستجو</h1>

        <p className="mb-7 text-sm text-muted">
          نتایج مربوط به عبارت «{query}»
        </p>

        <form
          onSubmit={handleSearch}
          className="mb-8 flex max-w-2xl items-center gap-2"
        >
          <Input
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

        {searchResults.length > 0 ? (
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
