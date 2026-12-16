import { create } from "zustand";
import { persist } from "zustand/middleware";

export const ORDER_STATUSES = {
  PENDING: "pending",
  PROCESSING: "processing",
  SHIPPED: "shipped",
  DELIVERED: "delivered",
  CANCELLED: "cancelled",
};

export const PAYMENT_STATUSES = {
  UNPAID: "unpaid",
  PAID: "paid",
  FAILED: "failed",
};

const validOrderStatuses = Object.values(ORDER_STATUSES);
const validPaymentStatuses = Object.values(PAYMENT_STATUSES);

const useOrderStore = create(
  persist(
    (set) => ({
      orders: [],

      createOrder: (orderData) => {
        const newOrder = {
          ...orderData,
          id: `NOVA-${Date.now()}`,
          createdAt: new Date().toISOString(),
          status: ORDER_STATUSES.PENDING,
          paymentStatus: PAYMENT_STATUSES.UNPAID,
        };

        set((state) => ({
          orders: [newOrder, ...state.orders],
        }));

        return newOrder;
      },

      updateOrderStatus: (orderId, newStatus) => {
        if (!validOrderStatuses.includes(newStatus)) {
          return;
        }

        set((state) => ({
          orders: state.orders.map((order) =>
            order.id === orderId ? { ...order, status: newStatus } : order,
          ),
        }));
      },

      updatePaymentStatus: (orderId, newStatus) => {
        if (!validPaymentStatuses.includes(newStatus)) {
          return;
        }

        set((state) => ({
          orders: state.orders.map((order) =>
            order.id === orderId
              ? { ...order, paymentStatus: newStatus }
              : order,
          ),
        }));
      },

      cancelOrder: (orderId) => {
        set((state) => ({
          orders: state.orders.map((order) =>
            order.id === orderId && order.status === ORDER_STATUSES.PENDING
              ? {
                  ...order,
                  status: ORDER_STATUSES.CANCELLED,
                }
              : order,
          ),
        }));
      },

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
