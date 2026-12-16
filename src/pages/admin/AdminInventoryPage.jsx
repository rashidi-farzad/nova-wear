import { useMemo, useState } from "react";
import { Package, AlertTriangle, CheckCircle } from "lucide-react";

import Container from "../../components/ui/Container";
import Input from "../../components/ui/Input";
import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";

import useProductStore from "../../store/productStore";

function formatNumber(value) {
  return new Intl.NumberFormat("fa-IR").format(value);
}

function AdminInventoryPage() {
  const products = useProductStore((state) => state.products);
  const updateVariantStock = useProductStore(
    (state) => state.updateVariantStock,
  );

  const [search, setSearch] = useState("");
  const [stockChanges, setStockChanges] = useState({});
  const [stockErrors, setStockErrors] = useState({});

  const inventoryItems = useMemo(() => {
    return products.flatMap((product) =>
      product.variants.map((variant) => ({
        productId: product.id,
        variantId: variant.id,
        productName: product.name,
        image: product.image,
        color: variant.color,
        colorCode: variant.colorCode,
        size: variant.size,
        sku: variant.sku,
        stock: variant.stock,
      })),
    );
  }, [products]);

  const filteredItems = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return inventoryItems;

    return inventoryItems.filter((item) =>
      [item.productName, item.color, item.size, item.sku].some((value) =>
        String(value || "")
          .toLowerCase()
          .includes(query),
      ),
    );
  }, [inventoryItems, search]);

  const totalStock = inventoryItems.reduce(
    (total, item) => total + item.stock,
    0,
  );

  const outOfStockCount = inventoryItems.filter(
    (item) => item.stock === 0,
  ).length;

  const lowStockCount = inventoryItems.filter(
    (item) => item.stock > 0 && item.stock <= 5,
  ).length;

  const handleStockChange = (variantId, value) => {
    setStockChanges((previous) => ({
      ...previous,
      [variantId]: value,
    }));

    setStockErrors((previous) => ({
      ...previous,
      [variantId]: "",
    }));
  };

  const handleSaveStock = (item) => {
    const value = stockChanges[item.variantId];

    if (value === undefined || value.trim() === "") {
      setStockErrors((previous) => ({
        ...previous,
        [item.variantId]: "موجودی را وارد کنید.",
      }));
      return;
    }

    const newStock = Number(value);

    if (!Number.isSafeInteger(newStock) || newStock < 0) {
      setStockErrors((previous) => ({
        ...previous,
        [item.variantId]: "موجودی باید عدد صحیح و غیرمنفی باشد.",
      }));
      return;
    }

    updateVariantStock(item.productId, item.variantId, newStock);

    setStockChanges((previous) => {
      const updated = { ...previous };
      delete updated[item.variantId];
      return updated;
    });

    setStockErrors((previous) => {
      const updated = { ...previous };
      delete updated[item.variantId];
      return updated;
    });
  };

  return (
    <Container className="py-10">
      <div className="mb-8">
        <h1 className="text-2xl font-bold">مدیریت موجودی انبار</h1>
        <p className="mt-2 text-sm text-muted">
          موجودی هر رنگ و سایز را به‌صورت مستقل مدیریت کن.
        </p>
      </div>

      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-gray-200 bg-white p-5">
          <div className="mb-3 flex items-center gap-3 text-muted">
            <Package size={20} />
            <span className="text-sm">مجموع موجودی</span>
          </div>
          <p className="text-2xl font-bold">{formatNumber(totalStock)}</p>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-5">
          <div className="mb-3 flex items-center gap-3 text-muted">
            <AlertTriangle size={20} />
            <span className="text-sm">تنوع‌های ناموجود</span>
          </div>
          <p className="text-2xl font-bold">{formatNumber(outOfStockCount)}</p>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-5">
          <div className="mb-3 flex items-center gap-3 text-muted">
            <CheckCircle size={20} />
            <span className="text-sm">موجودی کم (۱ تا ۵)</span>
          </div>
          <p className="text-2xl font-bold">{formatNumber(lowStockCount)}</p>
        </div>
      </div>

      <div className="mb-6">
        <Input
          placeholder="جستجو بر اساس محصول، رنگ، سایز یا SKU..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </div>

      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
        {filteredItems.length === 0 ? (
          <div className="py-16 text-center">
            <Package size={40} className="mx-auto mb-4 text-gray-300" />
            <p className="font-medium">موردی پیدا نشد.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-right">
              <thead className="bg-cream text-sm text-muted">
                <tr>
                  <th className="px-5 py-4 font-medium">محصول</th>
                  <th className="px-5 py-4 font-medium">رنگ</th>
                  <th className="px-5 py-4 font-medium">سایز</th>
                  <th className="px-5 py-4 font-medium">SKU</th>
                  <th className="px-5 py-4 font-medium">وضعیت</th>
                  <th className="px-5 py-4 font-medium">موجودی جدید</th>
                  <th className="px-5 py-4 font-medium">عملیات</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {filteredItems.map((item) => {
                  const inputValue =
                    stockChanges[item.variantId] ?? String(item.stock);

                  const hasChanged =
                    stockChanges[item.variantId] !== undefined &&
                    String(item.stock) !== String(inputValue);

                  const numericValue = Number(inputValue);

                  const isValid =
                    inputValue.trim() !== "" &&
                    Number.isSafeInteger(numericValue) &&
                    numericValue >= 0;

                  const displayedStock = isValid ? numericValue : item.stock;

                  return (
                    <tr key={`${item.productId}-${item.variantId}`}>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={item.image}
                            alt={item.productName}
                            className="h-12 w-10 rounded-lg object-cover"
                          />
                          <span className="font-medium">
                            {item.productName}
                          </span>
                        </div>
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2 text-sm">
                          <span
                            className="h-5 w-5 rounded-full border border-gray-200"
                            style={{ backgroundColor: item.colorCode }}
                          />
                          {item.color}
                        </div>
                      </td>

                      <td className="px-5 py-4 text-sm">{item.size}</td>

                      <td className="px-5 py-4 text-sm text-muted">
                        {item.sku}
                      </td>

                      <td className="px-5 py-4">
                        {displayedStock === 0 ? (
                          <Badge variant="danger">ناموجود</Badge>
                        ) : displayedStock <= 5 ? (
                          <Badge variant="discount">موجودی کم</Badge>
                        ) : (
                          <Badge variant="success">موجود</Badge>
                        )}
                      </td>

                      <td className="px-5 py-4">
                        <div className="w-28">
                          <Input
                            type="number"
                            min="0"
                            step="1"
                            value={inputValue}
                            onChange={(event) =>
                              handleStockChange(
                                item.variantId,
                                event.target.value,
                              )
                            }
                          />

                          {stockErrors[item.variantId] && (
                            <p className="mt-1 text-xs text-red-500">
                              {stockErrors[item.variantId]}
                            </p>
                          )}
                        </div>
                      </td>

                      <td className="px-5 py-4">
                        <Button
                          size="sm"
                          disabled={!hasChanged || !isValid}
                          onClick={() => handleSaveStock(item)}
                        >
                          ذخیره
                        </Button>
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
        نمایش {formatNumber(filteredItems.length)} تنوع از مجموع{" "}
        {formatNumber(inventoryItems.length)} تنوع محصول
      </p>
    </Container>
  );
}

export default AdminInventoryPage;
