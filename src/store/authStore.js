import { create } from "zustand";

const useAuthStore = create((set) => ({
  user: null,
  isAuthenticated: false,

  login: (userData) =>
    set({
      user: {
        ...userData,
        addresses: Array.isArray(userData.addresses) ? userData.addresses : [],
      },
      isAuthenticated: true,
    }),

  logout: () =>
    set({
      user: null,
      isAuthenticated: false,
    }),

  updateUser: (updatedData) =>
    set((state) => {
      if (!state.user) return state;

      return {
        user: {
          ...state.user,
          ...updatedData,
        },
      };
    }),

  addAddress: (addressData) =>
    set((state) => {
      if (!state.user) return state;

      const addresses = Array.isArray(state.user.addresses)
        ? state.user.addresses
        : [];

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
    set((state) => {
      if (!state.user) return state;

      const addresses = Array.isArray(state.user.addresses)
        ? state.user.addresses
        : [];

      return {
        user: {
          ...state.user,
          addresses: addresses.map((address) =>
            String(address.id) === String(addressId)
              ? { ...address, ...updatedData }
              : address,
          ),
        },
      };
    }),

  removeAddress: (addressId) =>
    set((state) => {
      if (!state.user) return state;

      const addresses = Array.isArray(state.user.addresses)
        ? state.user.addresses
        : [];

      const deletedAddress = addresses.find(
        (address) => String(address.id) === String(addressId),
      );

      let remainingAddresses = addresses.filter(
        (address) => String(address.id) !== String(addressId),
      );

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
    set((state) => {
      if (!state.user) return state;

      const addresses = Array.isArray(state.user.addresses)
        ? state.user.addresses
        : [];

      return {
        user: {
          ...state.user,
          addresses: addresses.map((address) => ({
            ...address,
            isDefault: String(address.id) === String(addressId),
          })),
        },
      };
    }),
}));

export default useAuthStore;
