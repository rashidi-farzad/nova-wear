import { BrowserRouter, Routes, Route } from "react-router";

import MainLayout from "./components/layout/MainLayout";
import AuthInitializer from "./app/AuthInitializer";
import ProtectedRoute from "./components/shared/ProtectedRoute";
import GuestRoute from "./components/shared/GuestRoute";

import HomePage from "./pages/HomePage";
import ProductsPage from "./pages/ProductsPage";
import ProductDetailsPage from "./pages/ProductDetailsPage";
import CartPage from "./pages/CartPage";
import WishlistPage from "./pages/WishlistPage";
import SearchPage from "./pages/SearchPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import ForgotPasswordPage from "./pages/ForgotPasswordPage";
import ProfilePage from "./pages/ProfilePage";
import CheckoutPage from "./pages/CheckoutPage";
import OrderDetailsPage from "./pages/OrderDetailsPage";
import OrderSuccessPage from "./pages/OrderSuccessPage";
import NotFoundPage from "./pages/NotFoundPage";

import CategoryProductsPage from "./features/products/components/CategoryProductsPage";
import SpecialProductsPage from "./features/products/components/SpecialProductsPage";

import AdminOrdersPage from "./pages/admin/AdminOrdersPage";
import AdminProductsPage from "./pages/admin/AdminProductsPage";
import AdminProductCreatePage from "./pages/admin/AdminProductCreatePage";
import AdminProductEditPage from "./pages/admin/AdminProductEditPage";
import AdminInventoryPage from "./pages/admin/AdminInventoryPage";
import AdminDashboardPage from "./pages/admin/AdminDashboardPage";

function App() {
  return (
    <BrowserRouter>
      <AuthInitializer>
        <MainLayout>
          <Routes>
            {/* صفحات عمومی */}
            <Route path="/" element={<HomePage />} />

            <Route path="/products" element={<ProductsPage />} />

            <Route
              path="/products/:productId"
              element={<ProductDetailsPage />}
            />

            <Route path="/cart" element={<CartPage />} />

            <Route path="/wishlist" element={<WishlistPage />} />

            <Route path="/search" element={<SearchPage />} />

            {/* دسته‌بندی محصولات */}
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

            {/* محصولات ویژه */}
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

            {/* صفحات مخصوص کاربران مهمان */}
            <Route
              path="/login"
              element={
                <GuestRoute>
                  <LoginPage />
                </GuestRoute>
              }
            />

            <Route
              path="/register"
              element={
                <GuestRoute>
                  <RegisterPage />
                </GuestRoute>
              }
            />

            <Route
              path="/forgot-password"
              element={
                <GuestRoute>
                  <ForgotPasswordPage />
                </GuestRoute>
              }
            />

            {/* صفحات مخصوص کاربران واردشده */}
            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <ProfilePage />
                </ProtectedRoute>
              }
            />

            <Route
              path="/checkout"
              element={
                <ProtectedRoute>
                  <CheckoutPage />
                </ProtectedRoute>
              }
            />

            <Route
              path="/orders/:orderId"
              element={
                <ProtectedRoute>
                  <OrderDetailsPage />
                </ProtectedRoute>
              }
            />

            <Route
              path="/order-success/:orderId"
              element={
                <ProtectedRoute>
                  <OrderSuccessPage />
                </ProtectedRoute>
              }
            />

            {/* پنل مدیریت */}
            <Route
              path="/admin"
              element={
                <ProtectedRoute allowedRoles={["admin"]}>
                  <AdminDashboardPage />
                </ProtectedRoute>
              }
            />

            <Route
              path="/admin/orders"
              element={
                <ProtectedRoute allowedRoles={["admin"]}>
                  <AdminOrdersPage />
                </ProtectedRoute>
              }
            />

            <Route
              path="/admin/products"
              element={
                <ProtectedRoute allowedRoles={["admin"]}>
                  <AdminProductsPage />
                </ProtectedRoute>
              }
            />

            <Route
              path="/admin/products/new"
              element={
                <ProtectedRoute allowedRoles={["admin"]}>
                  <AdminProductCreatePage />
                </ProtectedRoute>
              }
            />

            <Route
              path="/admin/products/:productId/edit"
              element={
                <ProtectedRoute allowedRoles={["admin"]}>
                  <AdminProductEditPage />
                </ProtectedRoute>
              }
            />

            <Route
              path="/admin/inventory"
              element={
                <ProtectedRoute allowedRoles={["admin"]}>
                  <AdminInventoryPage />
                </ProtectedRoute>
              }
            />

            {/* صفحه 404 */}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </MainLayout>
      </AuthInitializer>
    </BrowserRouter>
  );
}

export default App;
