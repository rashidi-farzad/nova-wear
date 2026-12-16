import { BrowserRouter, Routes, Route } from "react-router";
import CartPage from "./pages/CartPage";
import WishlistPage from "./pages/WishlistPage";
import CategoryProductsPage from "./features/products/components/CategoryProductsPage";
import MainLayout from "./components/layout/MainLayout";
import SearchPage from "./pages/SearchPage";
import SpecialProductsPage from "./features/products/components/SpecialProductsPage";
import HomePage from "./pages/HomePage";
import ProductsPage from "./pages/ProductsPage";
import ProductDetailsPage from "./pages/ProductDetailsPage";
import LoginPage from "./pages/LoginPage";
import NotFoundPage from "./pages/NotFoundPage";
import ProfilePage from "./pages/ProfilePage";
import CheckoutPage from "./pages/CheckoutPage";
import OrderDetailsPage from "./pages/OrderDetailsPage";
import OrderSuccessPage from "./pages/OrderSuccessPage";
import AdminOrdersPage from "./pages/admin/AdminOrdersPage";

function App() {
  return (
    <BrowserRouter>
      <MainLayout>
        <Routes>
          <Route path="/" element={<HomePage />} />

          <Route path="/products" element={<ProductsPage />} />

          <Route path="/profile" element={<ProfilePage />} />

          <Route path="/products/:productId" element={<ProductDetailsPage />} />

          <Route path="/login" element={<LoginPage />} />

          <Route path="/cart" element={<CartPage />} />

          <Route path="/checkout" element={<CheckoutPage />} />

          <Route path="/orders/:orderId" element={<OrderDetailsPage />} />

          <Route
            path="/order-success/:orderId"
            element={<OrderSuccessPage />}
          />

          <Route path="/wishlist" element={<WishlistPage />} />

          <Route path="/search" element={<SearchPage />} />

          <Route
            path="/women"
            element={
              <CategoryProductsPage
                gender="women"
                title="پوشاک زنانه"
                description="جدیدترین محصولات و استایل‌های زنانه NOVA Wear"
              />
            }
          />

          <Route
            path="/men"
            element={
              <CategoryProductsPage
                gender="men"
                title="پوشاک مردانه"
                description="جدیدترین محصولات و استایل‌های مردانه NOVA Wear"
              />
            }
          />

          <Route
            path="/new-arrivals"
            element={
              <SpecialProductsPage
                type="new"
                title="جدیدترین محصولات"
                description="جدیدترین انتخاب‌ها و استایل‌های NOVA Wear"
              />
            }
          />

          <Route
            path="/sale"
            element={
              <SpecialProductsPage
                type="sale"
                title="محصولات تخفیف‌دار"
                description="فرصت خرید محصولات منتخب با قیمت ویژه"
              />
            }
          />

          <Route path="*" element={<NotFoundPage />} />

          <Route path="/admin/orders" element={<AdminOrdersPage />} />
        </Routes>
      </MainLayout>
    </BrowserRouter>
  );
}

export default App;
