import api from "./api";

export type LoginPayload = { email: string; password: string };
export type RegisterPayload = { firstName: string; lastName: string; email: string; password: string; membershipType?: string };
export type AuthResponse = { token: string; user: { id: string; email: string; firstName: string } };

export const authService = {
  login: (payload: LoginPayload) => api.post<AuthResponse>("/auth/login", payload).then((r) => r.data),
  register: (payload: RegisterPayload) => api.post<AuthResponse>("/auth/register", payload).then((r) => r.data),
  me: () => api.get<AuthResponse["user"]>("/auth/me").then((r) => r.data),
  logout: () => api.post("/auth/logout").then((r) => r.data),
};
