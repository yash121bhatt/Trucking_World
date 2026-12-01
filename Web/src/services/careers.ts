import api from "./api";
export const careersService = {
  list: () => api.get("/jobs").then((r) => r.data),
  get: (slug: string) => api.get(`/jobs/${slug}`).then((r) => r.data),
  apply: (payload: any) => api.post("/jobs/apply", payload).then((r) => r.data),
  applications: () => api.get("/applications/me").then((r) => r.data),
};
