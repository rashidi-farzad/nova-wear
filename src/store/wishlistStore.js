import { create } from "zustand";
import { persist } from "zustand/middleware";

const useWishlistStore = create(
  persist(
    (set) => ({
      items: [],

      toggleWishlist: (product) =>
        set((state) => {
          const isExist = state.items.some((item) => item.id === product.id);

          return {
            items: isExist
              ? state.items.filter((item) => item.id !== product.id)
              : [...state.items, product],
          };
        }),

      removeFromWishlist: (productId) =>
        set((state) => ({
          items: state.items.filter((item) => item.id !== productId),
        })),

      clearWishlist: () => set({ items: [] }),
    }),
    {
      name: "nova-wear-wishlist",
    },
  ),
);

export default useWishlistStore;
