import { useState } from "react";
import { Search, UserRound, ShoppingBag, Menu, Heart, X } from "lucide-react";
import { Link } from "react-router";

import Container from "../ui/Container";
import SearchModal from "../../features/products/components/SearchModal";

import useCartStore from "../../store/cartStore";
import useWishlistStore from "../../store/wishlistStore";

const navigationItems = [
  { title: "صفحه اصلی", href: "/" },
  { title: "زنانه", href: "/women" },
  { title: "مردانه", href: "/men" },
  { title: "جدیدترین‌ها", href: "/new-arrivals" },
  { title: "تخفیف‌ها", href: "/sale" },
];

function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const totalCartItems = useCartStore((state) =>
    state.items.reduce((total, item) => total + item.quantity, 0),
  );

  const wishlistCount = useWishlistStore((state) => state.items.length);

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-white">
      <Container>
        <div className="flex h-20 items-center justify-between gap-4">
          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((previous) => !previous)}
            aria-label={isMobileMenuOpen ? "بستن منو" : "باز کردن منو"}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation"
            className="rounded-lg p-2 transition hover:bg-cream lg:hidden"
          >
            {isMobileMenuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>

          {/* Logo */}
          <Link
            to="/"
            onClick={closeMobileMenu}
            className="shrink-0 text-2xl font-black tracking-tight"
          >
            NOVA<span className="font-light">WEAR</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-7 lg:flex">
            {navigationItems.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className="text-sm font-medium text-brand transition hover:text-muted"
              >
                {item.title}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-1 sm:gap-3">
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              aria-label="جستجو"
              className="rounded-full p-2 transition hover:bg-cream"
            >
              <Search size={21} />
            </button>

            {/* Wishlist */}
            <Link
              to="/wishlist"
              aria-label="علاقه‌مندی‌ها"
              className="relative hidden rounded-full p-2 transition hover:bg-cream sm:flex"
            >
              <Heart size={21} />

              {wishlistCount > 0 && (
                <span className="absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full bg-red-600 text-[10px] font-bold text-white">
                  {wishlistCount > 99 ? "99+" : wishlistCount}
                </span>
              )}
            </Link>

            {/* Profile */}
            <Link
              to="/profile"
              aria-label="حساب کاربری"
              className="hidden rounded-full p-2 transition hover:bg-cream sm:flex"
            >
              <UserRound size={21} />
            </Link>

            {/* Cart */}
            <Link
              to="/cart"
              aria-label="سبد خرید"
              className="relative rounded-full p-2 transition hover:bg-cream"
            >
              <ShoppingBag size={21} />

              {totalCartItems > 0 && (
                <span className="absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full bg-red-600 text-[10px] font-bold text-white">
                  {totalCartItems > 99 ? "99+" : totalCartItems}
                </span>
              )}
            </Link>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <nav
            id="mobile-navigation"
            className="border-t border-border py-4 lg:hidden"
          >
            <div className="flex flex-col">
              {navigationItems.map((item) => (
                <Link
                  key={item.href}
                  to={item.href}
                  onClick={closeMobileMenu}
                  className="rounded-lg px-3 py-3 text-sm transition hover:bg-cream"
                >
                  {item.title}
                </Link>
              ))}

              <div className="my-2 border-t border-border" />

              <Link
                to="/wishlist"
                onClick={closeMobileMenu}
                className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm transition hover:bg-cream"
              >
                <Heart size={18} />
                علاقه‌مندی‌ها
                {wishlistCount > 0 && (
                  <span className="text-xs text-muted">({wishlistCount})</span>
                )}
              </Link>

              <Link
                to="/profile"
                onClick={closeMobileMenu}
                className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm transition hover:bg-cream"
              >
                <UserRound size={18} />
                حساب کاربری
              </Link>
            </div>
          </nav>
        )}
      </Container>

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
      />
    </header>
  );
}

export default Header;
