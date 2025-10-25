import { create } from "zustand";
import { persist } from "zustand/middleware";
import { filmsApi } from "../api/filmsApi";
import { planetsApi } from "../api/planetsApi";
import { peopleApi } from "../api/peoplesApi";

export const useStarWars = create(
  persist(
    (set, get) => ({
      films: [],
      planets: [],
      characters: [],

      getFilms: async () => {
        try {
          const films = await filmsApi.getAll();
          set({ films });
        } catch (error) {
          console.error("Ошибка при загрузке фильмов:", error);
        }
      },
      getCharacters: async () => {
        const characters = await peopleApi.getAll();
        set({ characters });
      },
      getPlanets: async () => {
        const planets = await planetsApi.getAll();
        set({ planets });
      },
    }),
    { name: "starwars-storage" }
  )
);
