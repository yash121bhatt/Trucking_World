import api from "./api";

export type Member = { id: string; firstName: string; lastName: string; email: string; membershipType: string };
export const membersService = {
  getProfile: () => api.get<Member>("/members/me").then((r) => r.data),
  updateProfile: (payload: Partial<Member>) => api.patch<Member>("/members/me", payload).then((r) => r.data),
  list: () => api.get<Member[]>("/members").then((r) => r.data),
};
