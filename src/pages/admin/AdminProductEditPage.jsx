import { useNavigate, useParams } from "react-router";
import { ArrowRight, AlertCircle } from "lucide-react";

import Container from "../../components/ui/Container";
import Button from "../../components/ui/Button";
import ProductForm from "../../features/products/components/admin/ProductForm";
import useProductStore from "../../store/productStore";

function AdminProductEditPage() {
  const navigate = useNavigate();
  const { productId } = useParams();

  const product = useProductStore((state) =>
    state.products.find((item) => String(item.id) === productId),
  );

  const updateProduct = useProductStore((state) => state.updateProduct);

  const handleUpdateProduct = (data) => {
    const updatedVariants = data.variants.map((variant) => {
      const existingVariant = product.variants.find(
        (item) => item.id === variant.id,
      );

      return {
        ...variant,
        id:
          existingVariant?.id || `${product.id}-${Date.now()}-${Math.random()}`,
      };
    });

    updateProduct(product.id, {
      ...data,
      variants: updatedVariants,
    });

    navigate("/admin/products");
  };

  if (!product) {
    return (
      <Container className="py-16">
        <div className="mx-auto max-w-lg rounded-2xl border border-gray-200 bg-white p-8 text-center">
          <AlertCircle size={42} className="mx-auto mb-4 text-red-500" />

          <h1 className="text-xl font-bold">محصول پیدا نشد</h1>

          <p className="mt-2 text-sm text-muted">
            محصول موردنظر حذف شده یا شناسه آن معتبر نیست.
          </p>

          <Button className="mt-6" onClick={() => navigate("/admin/products")}>
            بازگشت به محصولات
          </Button>
        </div>
      </Container>
    );
  }

  return (
    <Container className="py-10">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">ویرایش محصول</h1>
          <p className="mt-2 text-sm text-muted">
            اطلاعات محصول «{product.name}» را ویرایش کن.
          </p>
        </div>

        <Button
          type="button"
          variant="outline"
          onClick={() => navigate("/admin/products")}
        >
          <ArrowRight size={18} />
          بازگشت به محصولات
        </Button>
      </div>

      <ProductForm
        key={product.id}
        initialData={{
          name: product.name,
          category: product.category,
          gender: product.gender,
          description: product.description || "",
          price: product.price,
          salePrice: product.salePrice ?? "",
          image: product.image,
          badge: product.badge || "",
          variants: product.variants.map((variant) => ({
            ...variant,
          })),
        }}
        onSubmit={handleUpdateProduct}
        submitText="ذخیره تغییرات"
      />
    </Container>
  );
}

export default AdminProductEditPage;
