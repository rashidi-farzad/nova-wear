import { useMemo, useState } from "react";
import { Link } from "react-router";
import { Plus, Package, Pencil, Trash2, AlertTriangle } from "lucide-react";

import Container from "../../components/ui/Container";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import Select from "../../components/ui/Select";
import Badge from "../../components/ui/Badge";
import Modal from "../../components/ui/Modal";

import useProductStore from "../../store/productStore";

function formatPrice(price) {
  return new Intl.NumberFormat("fa-IR").format(price);
}

function AdminProductsPage() {
  const products = useProductStore((state) => state.products);
  const deleteProduct = useProductStore((state) => state.deleteProduct);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [productToDelete, setProductToDelete] = useState(null);

  const categories = [
    { value: "all", label: "همه دسته‌بندی‌ها" },
    { value: "پوشاک زنانه", label: "پوشاک زنانه" },
    { value: "پوشاک مردانه", label: "پوشاک مردانه" },
  ];

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(search.trim().toLowerCase());

      const matchesCategory =
        category === "all" || product.category === category;

      return matchesSearch && matchesCategory;
    });
  }, [products, search, category]);

  const totalStock = products.reduce((total, product) => {
    return (
      total +
      product.variants.reduce(
        (variantTotal, variant) => variantTotal + variant.stock,
        0,
      )
    );
  }, 0);

  const handleDeleteProduct = () => {
    if (!productToDelete) return;

    deleteProduct(productToDelete.id);
    setProductToDelete(null);
  };

  return (
    <Container className="py-10">
      <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold">مدیریت محصولات</h1>
          <p className="mt-2 text-sm text-muted">
            محصولات فروشگاه را مشاهده و مدیریت کن.
          </p>
        </div>

        <Link to="/admin/products/new">
          <Button>
            <Plus size={18} />
            افزودن محصول جدید
          </Button>
        </Link>
      </div>

      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-gray-200 bg-white p-5">
          <div className="mb-3 flex items-center gap-3 text-muted">
            <Package size={20} />
            <span className="text-sm">تعداد محصولات</span>
          </div>
          <p className="text-2xl font-bold">{formatPrice(products.length)}</p>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-5">
          <div className="mb-3 flex items-center gap-3 text-muted">
            <Package size={20} />
            <span className="text-sm">مجموع موجودی انبار</span>
          </div>
          <p className="text-2xl font-bold">{formatPrice(totalStock)}</p>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-5">
          <div className="mb-3 flex items-center gap-3 text-muted">
            <Package size={20} />
            <span className="text-sm">محصولات دارای تخفیف</span>
          </div>
          <p className="text-2xl font-bold">
            {formatPrice(
              products.filter(
                (product) =>
                  product.salePrice && product.salePrice < product.price,
              ).length,
            )}
          </p>
        </div>
      </div>

      <div className="mb-6 flex flex-col gap-3 sm:flex-row">
        <div className="flex-1">
          <Input
            placeholder="جستجوی نام محصول..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        <div className="sm:w-56">
          <Select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            options={categories}
          />
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
        {filteredProducts.length === 0 ? (
          <div className="py-16 text-center">
            <Package size={40} className="mx-auto mb-4 text-gray-300" />
            <p className="font-medium">محصولی پیدا نشد.</p>
            <p className="mt-2 text-sm text-muted">
              عبارت جستجو یا دسته‌بندی را تغییر بده.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[750px] text-right">
              <thead className="bg-cream text-sm text-muted">
                <tr>
                  <th className="px-5 py-4 font-medium">محصول</th>
                  <th className="px-5 py-4 font-medium">دسته‌بندی</th>
                  <th className="px-5 py-4 font-medium">قیمت</th>
                  <th className="px-5 py-4 font-medium">موجودی</th>
                  <th className="px-5 py-4 font-medium">وضعیت</th>
                  <th className="px-5 py-4 font-medium">عملیات</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {filteredProducts.map((product) => {
                  const stock = product.variants.reduce(
                    (total, variant) => total + variant.stock,
                    0,
                  );

                  return (
                    <tr key={product.id}>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="h-14 w-12 rounded-lg object-cover"
                          />
                          <span className="font-medium">{product.name}</span>
                        </div>
                      </td>

                      <td className="px-5 py-4 text-sm text-muted">
                        {product.category}
                      </td>

                      <td className="px-5 py-4">
                        <div className="text-sm font-medium">
                          {formatPrice(product.salePrice || product.price)}{" "}
                          تومان
                        </div>
                        {product.salePrice && (
                          <div className="mt-1 text-xs text-muted line-through">
                            {formatPrice(product.price)} تومان
                          </div>
                        )}
                      </td>

                      <td className="px-5 py-4 text-sm">
                        {formatPrice(stock)} عدد
                      </td>

                      <td className="px-5 py-4">
                        {stock > 0 ? (
                          <Badge variant="success">موجود</Badge>
                        ) : (
                          <Badge variant="danger">ناموجود</Badge>
                        )}
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2">
                          <Link
                            to={`/admin/products/${product.id}/edit`}
                            aria-label="ویرایش محصول"
                            className="rounded-lg p-2 text-blue-600 transition hover:bg-blue-50"
                          >
                            <Pencil size={17} />
                          </Link>

                          <button
                            type="button"
                            onClick={() => setProductToDelete(product)}
                            aria-label="حذف محصول"
                            className="rounded-lg p-2 text-red-500 transition hover:bg-red-50"
                          >
                            <Trash2 size={17} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <p className="mt-4 text-sm text-muted">
        نمایش {formatPrice(filteredProducts.length)} محصول از مجموع{" "}
        {formatPrice(products.length)} محصول
      </p>

      <Modal
        isOpen={Boolean(productToDelete)}
        onClose={() => setProductToDelete(null)}
      >
        <div className="p-6 text-center">
          <AlertTriangle size={42} className="mx-auto mb-4 text-red-500" />

          <h2 className="text-lg font-bold">حذف محصول</h2>

          <p className="mt-3 text-sm leading-7 text-muted">
            آیا مطمئنی که می‌خواهی محصول
            <strong className="mx-1 text-brand">{productToDelete?.name}</strong>
            را حذف کنی؟ این عملیات قابل بازگشت نیست.
          </p>

          <div className="mt-7 flex justify-center gap-3">
            <Button variant="outline" onClick={() => setProductToDelete(null)}>
              انصراف
            </Button>

            <Button variant="danger" onClick={handleDeleteProduct}>
              حذف محصول
            </Button>
          </div>
        </div>
      </Modal>
    </Container>
  );
}

export default AdminProductsPage;
