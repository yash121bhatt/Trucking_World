import api from "./api";
export type EventRegistration = { eventId: string; name: string; email: string; pass: string };
export const eventsService = {
  list: () => api.get("/events").then((r) => r.data),
  get: (slug: string) => api.get(`/events/${slug}`).then((r) => r.data),
  register: (payload: EventRegistration) => api.post("/events/register", payload).then((r) => r.data),
};
