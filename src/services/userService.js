import api from "./api";

const userService = {
  getProfile: () => api.get("/users/me"),

  updateProfile: (data) => api.patch("/users/me", data),
};

export default userService;
