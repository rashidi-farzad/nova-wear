import axios from "axios";

import useTokenStore from "../store/tokenStore";

const baseURL = import.meta.env.VITE_API_URL;

let refreshPromise = null;

const tokenService = {
  refreshAccessToken: async () => {
    if (!refreshPromise) {
      refreshPromise = axios
        .post(`${baseURL}/auth/refresh`, null, {
          withCredentials: true,
          timeout: 5000,
          headers: {
            "Content-Type": "application/json",
          },
        })
        .then((response) => {
          const result = response.data?.data;

          if (!result?.accessToken) {
            throw new Error("توکن جدید از سرور دریافت نشد.");
          }

          useTokenStore.getState().setAccessToken(result.accessToken);

          return result;
        })
        .finally(() => {
          refreshPromise = null;
        });
    }

    return refreshPromise;
  },
};

export default tokenService;
