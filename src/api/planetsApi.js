import { changeUrlFromId } from "../utils/changeUrlFromId";
import { api } from "./api";

export const planetsApi = {
  getAll: async () => {
    const res = await api.get("/planets/");
    return res.data.results;
  },
  getById: async (url) => {
    const id = changeUrlFromId(url);
    const res = await api.get(`/planets/${id}/`);
    return res.data;
  },
};
