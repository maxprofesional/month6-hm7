import { changeUrlFromId } from "../utils/changeUrlFromId";
import { api } from "./api";

export const peopleApi = {
  getAll: async () => {
    const res = await api.get("/people/");
    console.log(res.data.results);
    return res.data.results;
  },
  getById: async (id) => {
    const res = await api.get(`/people/${id}/`);
    return res.data;
  },
};
