import { create } from "zustand";
import { persist } from "zustand/middleware";

const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,

      login: (userData) =>
        set({
          user: {
            ...userData,
            addresses: userData.addresses || [],
          },
          isAuthenticated: true,
        }),

      logout: () =>
        set({
          user: null,
          isAuthenticated: false,
        }),

      updateUser: (updatedData) =>
        set((state) => ({
          user: {
            ...state.user,
            ...updatedData,
          },
        })),

      addAddress: (addressData) =>
        set((state) => {
          const addresses = state.user.addresses || [];

          const newAddress = {
            ...addressData,
            id: Date.now(),
            isDefault: addresses.length === 0,
          };

          return {
            user: {
              ...state.user,
              addresses: [...addresses, newAddress],
            },
          };
        }),

      updateAddress: (addressId, updatedData) =>
        set((state) => ({
          user: {
            ...state.user,
            addresses: state.user.addresses.map((address) =>
              address.id === addressId
                ? { ...address, ...updatedData }
                : address,
            ),
          },
        })),

      removeAddress: (addressId) =>
        set((state) => {
          const addresses = state.user.addresses || [];

          const deletedAddress = addresses.find(
            (address) => address.id === addressId,
          );

          let remainingAddresses = addresses.filter(
            (address) => address.id !== addressId,
          );

          // اگر آدرس پیش‌فرض حذف شده باشد،
          // اولین آدرس باقی‌مانده را پیش‌فرض می‌کنیم.
          if (deletedAddress?.isDefault && remainingAddresses.length > 0) {
            remainingAddresses = remainingAddresses.map((address, index) => ({
              ...address,
              isDefault: index === 0,
            }));
          }

          return {
            user: {
              ...state.user,
              addresses: remainingAddresses,
            },
          };
        }),

      setDefaultAddress: (addressId) =>
        set((state) => ({
          user: {
            ...state.user,
            addresses: state.user.addresses.map((address) => ({
              ...address,
              isDefault: address.id === addressId,
            })),
          },
        })),
    }),
    {
      name: "nova-wear-auth",
    },
  ),
);

export default useAuthStore;
