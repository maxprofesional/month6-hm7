import { api } from "./api";

export const peopleApi = {
  getAll: () => api.get("/people/"),
  getById: (id) => api.get(`/people/${id}/`),
};
