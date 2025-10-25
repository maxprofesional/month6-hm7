import { createBrowserRouter } from "react-router-dom";
import MainPage from "../pages/MainPage/MainPage";
import AppLayout from "../components/AppLayout";
import PeoplesPage from "../pages/PeoplesPage/PeoplesPage";
import PlanetsPage from "../pages/PlanetsPage/PlanetsPage";
import FilmsPage from "../pages/FilmsPage/FilmsPage";
import AboutPage from "../pages/AboutPage/AboutPage";
import NotFoundPage from "../pages/NotFoundPage/NotFoundPage";
import FilmDetail from "../modules/FilmDetail/FilmDetail";
import PlanetDetail from "../modules/PlanetDetail/PlanetDetail";
import PeopleDetail from "../modules/PeapleDetail/PeopleDetail";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      { index: true, element: <MainPage /> },
      { path: "peoples", element: <PeoplesPage /> },
      { path: "planets", element: <PlanetsPage /> },
      { path: "films", element: <FilmsPage /> },
      { path: "about", element: <AboutPage /> },
      { path: "*", element: <NotFoundPage /> },
      { path: "films/:id", element: <FilmDetail /> },
      { path: "planet/:idPlanet", element: <PlanetDetail /> },
      { path: "character/:idPerson", element: <PeopleDetail /> },
    ],
  },
]);
