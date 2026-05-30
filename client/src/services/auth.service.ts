import { api } from "@/services/api";

export const authService = {
  signup: (payload: {
    fullName: string;
    email: string;
    password: string;
    confirmPassword: string;
  }) => api.post("/auth/signup", payload),

  login: (payload: { email: string; password: string }) => api.post("/auth/login", payload),

  me: () => api.get("/auth/me"),

  logout: () => api.post("/auth/logout"),
};
