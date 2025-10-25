import { api } from "./api";

export const filmsApi = {
  getAll: async () => {
    const res = await api.get("/films/");
    return res.data.results;
  },
  getById: async (url) => {
    const res = await api.get(`/films/${url}/`);
    return res.data;
  },
};
