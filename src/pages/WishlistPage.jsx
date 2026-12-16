import { useEffect, useMemo } from "react";
import { Link } from "react-router";
import { Heart, ShoppingBag, Trash2 } from "lucide-react";

import Container from "../components/ui/Container";
import Button from "../components/ui/Button";
import ProductCard from "../features/products/components/ProductCard";

import useWishlistStore from "../store/wishlistStore";
import useProductStore from "../store/productStore";

function WishlistPage() {
  const items = useWishlistStore((state) => state.items);
  const removeFromWishlist = useWishlistStore(
    (state) => state.removeFromWishlist,
  );

  const products = useProductStore((state) => state.products);

  const wishlistProducts = useMemo(() => {
    const wishlistIds = items.map((item) => item.id);

    return products.filter((product) => wishlistIds.includes(product.id));
  }, [items, products]);

  // Remove deleted products from wishlist
  useEffect(() => {
    const productIds = new Set(products.map((product) => product.id));

    items.forEach((item) => {
      if (!productIds.has(item.id)) {
        removeFromWishlist(item.id);
      }
    });
  }, [items, products, removeFromWishlist]);

  return (
    <Container className="py-12">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">علاقه‌مندی‌های من</h1>
          <p className="mt-2 text-sm text-gray-500">
            محصولات موردعلاقه‌ات را اینجا پیدا می‌کنی.
          </p>
        </div>

        <span className="text-sm text-gray-500">
          {wishlistProducts.length} محصول
        </span>
      </div>

      {wishlistProducts.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-gray-200 py-20 text-center">
          <Heart size={48} className="mb-4 text-gray-300" />

          <h2 className="mb-2 text-lg font-bold">
            لیست علاقه‌مندی‌ها خالی است
          </h2>

          <p className="mb-6 text-sm text-gray-500">
            هنوز محصولی به علاقه‌مندی‌ها اضافه نکرده‌ای.
          </p>

          <Link to="/products">
            <Button>
              <ShoppingBag size={18} />
              مشاهده محصولات
            </Button>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {wishlistProducts.map((product) => (
            <div key={product.id} className="relative">
              <ProductCard product={product} />

              <button
                type="button"
                onClick={() => removeFromWishlist(product.id)}
                aria-label="حذف از علاقه‌مندی‌ها"
                className="absolute left-3 top-3 z-10 rounded-full bg-white p-2 text-red-500 shadow transition hover:bg-red-50"
              >
                <Trash2 size={17} />
              </button>
            </div>
          ))}
        </div>
      )}
    </Container>
  );
}

export default WishlistPage;
