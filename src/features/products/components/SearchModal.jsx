import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { Link } from "react-router";

import Modal from "../../../components/ui/Modal";
import Input from "../../../components/ui/Input";
import Button from "../../../components/ui/Button";
import ProductCard from "./ProductCard";
import useProductStore from "../../../store/productStore";

function SearchModal({ isOpen, onClose }) {
  const products = useProductStore((state) => state.products);

  const [searchQuery, setSearchQuery] = useState("");
  const [submittedQuery, setSubmittedQuery] = useState("");

  const searchResults = useMemo(() => {
    if (!submittedQuery.trim()) return [];

    const normalizedQuery = submittedQuery.trim().toLowerCase();

    return products.filter((product) => {
      return (
        product.name.toLowerCase().includes(normalizedQuery) ||
        product.category.toLowerCase().includes(normalizedQuery) ||
        product.description?.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [products, submittedQuery]);

  const handleSearch = (event) => {
    event.preventDefault();
    setSubmittedQuery(searchQuery);
  };

  const handleClose = () => {
    setSearchQuery("");
    setSubmittedQuery("");
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose}>
      <div className="p-5 sm:p-7">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-lg font-bold">جستجوی محصولات</h2>

          <button
            type="button"
            onClick={handleClose}
            aria-label="بستن جستجو"
            className="rounded-full p-2 transition hover:bg-cream"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSearch}>
          <div className="flex items-center gap-2">
            <Input
              placeholder="نام محصول موردنظر را وارد کنید..."
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              className="flex-1"
            />

            <Button type="submit" disabled={!searchQuery.trim()}>
              <Search size={18} />
              جستجو
            </Button>
          </div>
        </form>

        {submittedQuery && (
          <div className="mt-7">
            <p className="mb-4 text-sm text-muted">
              {searchResults.length > 0
                ? `${searchResults.length} محصول پیدا شد.`
                : "محصولی با این مشخصات پیدا نشد."}
            </p>

            {searchResults.length > 0 && (
              <>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {searchResults.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onProductClick={handleClose}
                    />
                  ))}
                </div>

                <div className="mt-6 text-center">
                  <Link
                    to={`/search?q=${encodeURIComponent(submittedQuery.trim())}`}
                    onClick={handleClose}
                    className="text-sm font-bold text-primary transition hover:opacity-70"
                  >
                    مشاهده همه نتایج جستجو
                  </Link>
                </div>
              </>
            )}
          </div>
        )}

        {!submittedQuery && (
          <p className="mt-4 text-xs text-muted">
            نام محصول، دسته‌بندی یا عبارت موردنظر خود را وارد کنید.
          </p>
        )}
      </div>
    </Modal>
  );
}

export default SearchModal;
