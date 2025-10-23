import { api } from "./api";

export const filmsApi = {
  getAll: async () => {
    const res = await api.get("/films/");
    console.log(res);
    return res;
  },
  getById: (id) => api.get(`/films/${id}/`),
};
