import { create } from "zustand";
import { persist } from "zustand/middleware";

const useOrderStore = create(
  persist(
    (set) => ({
      orders: [],

      createOrder: (orderData) => {
        const newOrder = {
          ...orderData,
          id: `NOVA-${Date.now()}`,
          createdAt: new Date().toISOString(),
          status: "pending",
          paymentStatus: "unpaid",
        };

        set((state) => ({
          orders: [newOrder, ...state.orders],
        }));

        return newOrder;
      },

      updateOrderStatus: (orderId, newStatus) =>
        set((state) => ({
          orders: state.orders.map((order) =>
            order.id === orderId ? { ...order, status: newStatus } : order,
          ),
        })),

      getOrderById: (orderId) =>
        useOrderStore.getState().orders.find((order) => order.id === orderId),

      clearOrders: () => set({ orders: [] }),
    }),
    {
      name: "nova-wear-orders",
    },
  ),
);

export default useOrderStore;
