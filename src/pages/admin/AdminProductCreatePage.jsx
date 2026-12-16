import { useNavigate } from "react-router";
import { ArrowRight } from "lucide-react";

import Container from "../../components/ui/Container";
import Button from "../../components/ui/Button";
import ProductForm from "../../features/products/components/admin/ProductForm";
import useProductStore from "../../store/productStore";

function AdminProductCreatePage() {
  const navigate = useNavigate();
  const addProduct = useProductStore((state) => state.addProduct);

  const handleCreateProduct = (data) => {
    const productId = Date.now();

    const newProduct = {
      ...data,
      id: productId,
      variants: data.variants.map((variant, index) => ({
        ...variant,
        id: `${productId}-${index + 1}`,
      })),
    };

    addProduct(newProduct);

    navigate("/admin/products");
  };

  return (
    <Container className="py-10">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">افزودن محصول جدید</h1>
          <p className="mt-2 text-sm text-muted">
            اطلاعات محصول و تنوع‌های آن را وارد کن.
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

      <ProductForm onSubmit={handleCreateProduct} submitText="ثبت محصول" />
    </Container>
  );
}

export default AdminProductCreatePage;
