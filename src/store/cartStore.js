import { create } from "zustand";
import { persist } from "zustand/middleware";

const useCartStore = create(
  persist(
    (set) => ({
      items: [],

      // افزودن محصول به سبد خرید
      addItem: (product, variant, quantity) =>
        set((state) => {
          // جلوگیری از افزودن محصول ناموجود
          if (!variant || variant.stock <= 0) {
            return state;
          }

          // اعتبارسنجی تعداد درخواستی
          const validQuantity = Math.floor(Number(quantity));

          if (!Number.isFinite(validQuantity) || validQuantity <= 0) {
            return state;
          }

          const existingItem = state.items.find(
            (item) =>
              item.productId === product.id && item.variantId === variant.id,
          );

          if (existingItem) {
            return {
              items: state.items.map((item) =>
                item.productId === product.id && item.variantId === variant.id
                  ? {
                      ...item,
                      quantity: Math.min(
                        item.quantity + validQuantity,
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
                quantity: Math.min(validQuantity, variant.stock),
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
                  quantity: Math.min(
                    Math.max(1, Math.floor(Number(quantity) || 1)),
                    item.stock,
                  ),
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
