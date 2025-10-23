import React, { useEffect, useState } from "react";
import styles from "./peoplesPage.module.css";
import { useNavigate } from "react-router-dom";
import { peopleApi } from "../../api/peoplesApi";
const PeoplesPage = () => {
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  function onDetail(url) {
    const id = url.split("/").filter(Boolean).pop();
    navigate(`/peoples/${id}`);
  }

  useEffect(() => {
    async function fetchCharacters() {
      try {
        setLoading(true);
        const res = await peopleApi.getAll();
        if (res.data && res.data.results) {
          setCharacters(res.data.results);
        } else {
          setError("Не удалось получить список персонажей");
        }
      } catch (err) {
        setError("Ошибка при загрузке данных");
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    fetchCharacters();
  }, []);

  if (loading) return <p className={styles.loading}>Загрузка персонажей...</p>;
  if (error) return <p className={styles.error}>{error}</p>;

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
            <h2>{char.name}</h2>
            <p>
              <b>Пол:</b> {char.gender}
            </p>
            <p>
              <b>Рост:</b> {char.height} см
            </p>
            <p>
              <b>Вес:</b> {char.mass} кг
            </p>
            <p>
              <b>Цвет глаз:</b> {char.eye_color}
            </p>
            <p>
              <b>Цвет волос:</b> {char.hair_color}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PeoplesPage;
