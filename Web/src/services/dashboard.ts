import api from "./api";
export const dashboardService = {
  stats: () => api.get("/dashboard/stats").then((r) => r.data),
  notifications: () => api.get("/notifications").then((r) => r.data),
};
