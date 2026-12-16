import useWishlistStore from "../../../store/wishlistStore";
import { Heart } from "lucide-react";
import Badge from "../../../components/ui/Badge";

function formatPrice(price) {
  return new Intl.NumberFormat("fa-IR").format(price);
}

function ProductCard({ product, onProductClick }) {
  const {
    id,
    name,
    category,
    image,
    price,
    salePrice,
    colors = [],
    badge,
  } = product;

  const items = useWishlistStore((state) => state.items);

  const toggleWishlist = useWishlistStore((state) => state.toggleWishlist);

  const isWishlisted = items.some((item) => item.id === product.id);

  const hasDiscount = salePrice && salePrice < price;

  const discountPercentage = hasDiscount
    ? Math.round(((price - salePrice) / price) * 100)
    : 0;

  return (
    <article className="group min-w-0">
      {/* Product Image */}
      <div
        onClick={() => onProductClick?.(id)}
        className="relative cursor-pointer overflow-hidden rounded-2xl bg-cream-dark"
      >
        <div className="aspect-[3/4]">
          <img
            src={image}
            alt={name}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        </div>

        {badge && (
          <div className="absolute right-3 top-3">
            <Badge variant="dark">{badge}</Badge>
          </div>
        )}

        {hasDiscount && (
          <div className="absolute left-3 top-3">
            <Badge variant="discount">{formatPrice(discountPercentage)}٪</Badge>
          </div>
        )}

        <button
          type="button"
          aria-label={
            isWishlisted ? "حذف از علاقه‌مندی‌ها" : "افزودن به علاقه‌مندی‌ها"
          }
          onClick={(event) => {
            event.stopPropagation();
            toggleWishlist(product);
          }}
          className="absolute bottom-3 left-3 flex size-10 items-center justify-center rounded-full bg-white shadow-sm transition hover:scale-110"
        >
          <Heart
            size={19}
            className={
              isWishlisted ? "fill-red-500 text-red-500" : "text-brand"
            }
          />
        </button>
      </div>

      {/* Product Information */}
      <div onClick={() => onProductClick?.(id)} className="cursor-pointer pt-3">
        {category && <p className="mb-1 text-xs text-muted">{category}</p>}

        <h3 className="line-clamp-1 text-sm font-medium text-brand">{name}</h3>

        {/* Colors */}
        {colors.length > 0 && (
          <div className="mt-3 flex items-center gap-2">
            {colors.slice(0, 5).map((color) => (
              <span
                key={color.name}
                title={color.name}
                className="size-4 rounded-full border border-black/10"
                style={{ backgroundColor: color.value }}
              />
            ))}
          </div>
        )}

        {/* Prices */}
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="text-sm font-bold text-brand">
            {formatPrice(hasDiscount ? salePrice : price)}
            <span className="mr-1 text-xs font-normal text-muted">تومان</span>
          </span>

          {hasDiscount && (
            <span className="text-xs text-muted line-through">
              {formatPrice(price)}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
