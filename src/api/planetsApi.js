import { api } from "./api";

export const planetsApi = {
  getAll: () => api.get("/planets/"),
  getById: (id) => api.get(`/planets/${id}/`),
};
