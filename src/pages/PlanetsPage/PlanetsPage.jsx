import React, { useEffect } from "react";
import styles from "./planetsPage.module.css";
import { useStarWars } from "../../store/starWars";
import PlanetCard from "../../components/Card/Card";
import { useNavigate } from "react-router-dom";
import { changeUrlFromId } from "../../utils/changeUrlFromId";

const PlanetsPage = () => {
  const { planets, getPlanets } = useStarWars();
  const navigate = useNavigate();
  useEffect(() => {
    const fetchData = async () => {
      await getPlanets();
      console.log(planets);
    };
    fetchData();
  }, []);

  const onDetailPlanet = (url) => {
    const id = changeUrlFromId(url);
    navigate(`/planet/${id}`);
  };
  return (
    <div className={styles.parents}>
      {planets.map((planet) => {
        console.log(planet);
        return (
          <PlanetCard
            url={planet.url}
            onDetailPlanet={onDetailPlanet}
            key={planet.url}
            name={planet.name}
            climate={planet.climate}
            terrain={planet.terrain}
          />
        );
      })}
    </div>
  );
};

export default PlanetsPage;
