import React, { useEffect, useState } from "react";
import styles from "./peoplesPage.module.css";
import { useNavigate } from "react-router-dom";
import { useStarWars } from "../../store/starWars";
import { changeUrlFromId } from "../../utils/changeUrlFromId";

const PeoplesPage = () => {
  const { characters, getCharacters } = useStarWars();
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const onDetail = (url) => {
    navigate(`/character/${changeUrlFromId(url)}`);
  };

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      await getCharacters();
      setLoading(false);
    };
    fetchData();
  }, [getCharacters]);

  if (loading) return <p className={styles.loading}>Загрузка персонажей...</p>;

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Персонажи Star Wars</h1>
      <div className={styles.grid}>
        {characters.map((char) => (
          <div
            key={char.url}
            className={styles.card}
            onClick={() => onDetail(char.url)}
          >
            <h2 className={styles.name}>{char.name}</h2>
            <p className={styles.info}>
              <b>Пол:</b> {char.gender}
            </p>
            <p className={styles.info}>
              <b>Рост:</b> {char.height} см
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PeoplesPage;
