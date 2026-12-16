import { create } from "zustand";
import { persist } from "zustand/middleware";

const useCartStore = create(
  persist(
    (set) => ({
      items: [],

      // افزودن محصول به سبد خرید
      addItem: (product, variant, quantity) =>
        set((state) => {
          const existingItem = state.items.find(
            (item) =>
              item.productId === product.id && item.variantId === variant.id,
          );

          if (existingItem) {
            return {
              items: state.items.map((item) =>
                item.variantId === variant.id && item.productId === product.id
                  ? {
                      ...item,
                      quantity: Math.min(
                        item.quantity + quantity,
                        variant.stock,
                      ),
                    }
                  : item,
              ),
            };
          }

          return {
            items: [
              ...state.items,
              {
                productId: product.id,
                variantId: variant.id,
                name: product.name,
                image: product.image,
                color: variant.color,
                colorCode: variant.colorCode,
                size: variant.size,
                price: product.salePrice || product.price,
                originalPrice: product.price,
                quantity: Math.min(quantity, variant.stock),
                stock: variant.stock,
              },
            ],
          };
        }),

      // تغییر تعداد محصول
      updateQuantity: (variantId, quantity) =>
        set((state) => ({
          items: state.items.map((item) =>
            item.variantId === variantId
              ? {
                  ...item,
                  quantity: Math.min(Math.max(1, quantity), item.stock),
                }
              : item,
          ),
        })),

      // حذف محصول
      removeItem: (variantId) =>
        set((state) => ({
          items: state.items.filter((item) => item.variantId !== variantId),
        })),

      // خالی کردن سبد
      clearCart: () => set({ items: [] }),
    }),
    {
      name: "nova-wear-cart",
    },
  ),
);

export default useCartStore;
