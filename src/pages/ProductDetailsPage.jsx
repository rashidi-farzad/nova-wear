import { useState } from "react";
import { Link, useParams } from "react-router";
import { Heart, ShoppingBag, Check, ChevronLeft } from "lucide-react";

import useCartStore from "../store/cartStore";
import useWishlistStore from "../store/wishlistStore";
import useProductStore from "../store/productStore";

import Container from "../components/ui/Container";
import Button from "../components/ui/Button";
import Badge from "../components/ui/Badge";

function formatPrice(price) {
  return new Intl.NumberFormat("fa-IR").format(price || 0);
}

function ProductDetailsPage() {
  const { productId } = useParams();

  const products = useProductStore((state) => state.products);

  const product = products.find((item) => String(item.id) === productId);

  const addItem = useCartStore((state) => state.addItem);

  const wishlistItems = useWishlistStore((state) => state.items);
  const toggleWishlist = useWishlistStore((state) => state.toggleWishlist);

  const isWishlisted = wishlistItems.some((item) => item.id === product?.id);

  const firstVariant =
    product?.variants?.find((variant) => variant.stock > 0) ||
    product?.variants?.[0];

  const [selectedColor, setSelectedColor] = useState(
    () => firstVariant?.color || "",
  );
  const [selectedSize, setSelectedSize] = useState(
    () => firstVariant?.size || "",
  );
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <Container>
        <div className="flex min-h-[60vh] flex-col items-center justify-center">
          <h1 className="text-2xl font-bold">محصول پیدا نشد!</h1>

          <Link to="/products" className="mt-5">
            <Button>بازگشت به محصولات</Button>
          </Link>
        </div>
      </Container>
    );
  }

  const variants = Array.isArray(product.variants) ? product.variants : [];

  const availableColors = [
    ...new Map(variants.map((variant) => [variant.color, variant])).values(),
  ];

  const availableSizes = variants.filter(
    (variant) => variant.color === selectedColor,
  );

  const selectedVariant = variants.find(
    (variant) =>
      variant.color === selectedColor && variant.size === selectedSize,
  );

  const stock = selectedVariant?.stock ?? 0;

  const hasDiscount =
    product.salePrice > 0 && product.salePrice < product.price;

  const handleColorChange = (color) => {
    const firstVariant = variants.find(
      (variant) => variant.color === color && variant.stock > 0,
    );

    const fallbackVariant =
      firstVariant || variants.find((variant) => variant.color === color);

    setSelectedColor(color);
    setSelectedSize(fallbackVariant?.size || "");
    setQuantity(1);
  };

  const handleAddToCart = () => {
    if (!selectedVariant || stock <= 0 || quantity > stock) return;

    addItem(product, selectedVariant, quantity);
  };

  return (
    <div className="py-8 sm:py-12">
      <Container>
        <div className="mb-7 flex items-center gap-2 text-sm text-muted">
          <Link to="/" className="hover:text-brand">
            صفحه اصلی
          </Link>

          <ChevronLeft size={15} />

          <Link to="/products" className="hover:text-brand">
            محصولات
          </Link>

          <ChevronLeft size={15} />

          <span className="text-brand">{product.name}</span>
        </div>

        <div className="grid gap-8 lg:grid-cols-2 lg:gap-14">
          <div className="overflow-hidden rounded-2xl bg-cream-dark">
            <div className="relative aspect-[4/5]">
              <img
                src={product.image}
                alt={product.name}
                className="h-full w-full object-cover"
              />

              {product.badge && (
                <div className="absolute right-4 top-4">
                  <Badge variant="dark">{product.badge}</Badge>
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-col">
            <p className="text-sm text-muted">{product.category}</p>

            <h1 className="mt-3 text-2xl font-black sm:text-3xl">
              {product.name}
            </h1>

            <p className="mt-5 text-sm leading-8 text-muted">
              {product.description}
            </p>

            <div className="mt-6 flex items-center gap-3">
              <span className="text-2xl font-bold">
                {formatPrice(hasDiscount ? product.salePrice : product.price)}
                <span className="mr-1 text-sm font-normal text-muted">
                  تومان
                </span>
              </span>

              {hasDiscount && (
                <span className="text-sm text-muted line-through">
                  {formatPrice(product.price)}
                </span>
              )}
            </div>

            <div className="my-7 border-t border-border" />

            <div>
              <h3 className="text-sm font-bold">
                رنگ:
                <span className="mr-2 font-normal text-muted">
                  {selectedColor}
                </span>
              </h3>

              <div className="mt-4 flex items-center gap-3">
                {availableColors.map((color) => (
                  <button
                    key={color.color}
                    type="button"
                    title={color.color}
                    aria-label={`انتخاب رنگ ${color.color}`}
                    onClick={() => handleColorChange(color.color)}
                    className={`
                      flex size-10 items-center justify-center
                      rounded-full border-2 transition
                      ${
                        selectedColor === color.color
                          ? "border-brand"
                          : "border-transparent"
                      }
                    `}
                  >
                    <span
                      className="size-7 rounded-full border border-black/10"
                      style={{ backgroundColor: color.colorCode }}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-7">
              <h3 className="text-sm font-bold">سایز:</h3>

              <div className="mt-4 flex flex-wrap gap-3">
                {availableSizes.map((variant) => (
                  <button
                    key={variant.id}
                    type="button"
                    disabled={variant.stock === 0}
                    onClick={() => {
                      setSelectedSize(variant.size);
                      setQuantity(1);
                    }}
                    className={`
                      relative min-w-14 rounded-xl border px-4 py-3
                      text-sm transition
                      ${
                        selectedSize === variant.size
                          ? "border-brand bg-brand text-white"
                          : "border-border bg-white text-brand"
                      }
                      disabled:cursor-not-allowed
                      disabled:opacity-40
                    `}
                  >
                    {variant.size}

                    {variant.stock === 0 && (
                      <span className="absolute inset-0 flex items-center justify-center text-xs">
                        ×
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 text-sm">
              {selectedVariant && stock > 0 ? (
                <p className="flex items-center gap-2 text-green-700">
                  <Check size={17} />
                  موجود در انبار ({formatPrice(stock)} عدد)
                </p>
              ) : (
                <p className="text-red-600">
                  این ترکیب در حال حاضر ناموجود است.
                </p>
              )}
            </div>

            <div className="mt-7">
              <h3 className="mb-3 text-sm font-bold">تعداد:</h3>

              <div className="flex w-fit items-center overflow-hidden rounded-xl border border-border">
                <button
                  type="button"
                  disabled={quantity <= 1}
                  onClick={() => setQuantity((previous) => previous - 1)}
                  className="px-4 py-2.5 text-lg disabled:opacity-30"
                >
                  −
                </button>

                <span className="min-w-10 text-center text-sm">
                  {formatPrice(quantity)}
                </span>

                <button
                  type="button"
                  disabled={quantity >= stock || stock === 0}
                  onClick={() => setQuantity((previous) => previous + 1)}
                  className="px-4 py-2.5 text-lg disabled:opacity-30"
                >
                  +
                </button>
              </div>
            </div>

            <div className="mt-8 flex gap-3">
              <Button
                fullWidth
                size="lg"
                disabled={!selectedVariant || stock === 0}
                onClick={handleAddToCart}
              >
                <ShoppingBag size={19} />
                افزودن به سبد خرید
              </Button>

              <button
                type="button"
                onClick={() => toggleWishlist(product)}
                aria-label={
                  isWishlisted
                    ? "حذف از علاقه‌مندی‌ها"
                    : "افزودن به علاقه‌مندی‌ها"
                }
                className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-border transition hover:bg-cream"
              >
                <Heart
                  size={21}
                  className={
                    isWishlisted ? "fill-red-500 text-red-500" : "text-brand"
                  }
                />
              </button>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}

export default ProductDetailsPage;
