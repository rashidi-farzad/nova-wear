import { create } from "zustand";
import { persist } from "zustand/middleware";

import { products as initialProducts } from "../features/products/data/products";

const useProductStore = create(
  persist(
    (set) => ({
      products: initialProducts,

      addProduct: (productData) =>
        set((state) => ({
          products: [
            ...state.products,
            {
              ...productData,
              id: Date.now(),
            },
          ],
        })),

      updateProduct: (productId, updatedData) =>
        set((state) => ({
          products: state.products.map((product) =>
            product.id === productId ? { ...product, ...updatedData } : product,
          ),
        })),

      deleteProduct: (productId) =>
        set((state) => ({
          products: state.products.filter(
            (product) => product.id !== productId,
          ),
        })),

      updateVariantStock: (productId, variantId, newStock) =>
        set((state) => ({
          products: state.products.map((product) =>
            product.id === productId
              ? {
                  ...product,
                  variants: product.variants.map((variant) =>
                    variant.id === variantId
                      ? { ...variant, stock: newStock }
                      : variant,
                  ),
                }
              : product,
          ),
        })),
    }),
    {
      name: "nova-wear-products",
    },
  ),
);

export default useProductStore;
