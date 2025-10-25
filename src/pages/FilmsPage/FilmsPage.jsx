import React, { useEffect, useState } from "react";
import styles from "./filmsPage.module.css";
import { useNavigate } from "react-router-dom";
import { useStarWars } from "../../store/starWars";
import { changeUrlFromId } from "../../utils/changeUrlFromId";

const FilmsPage = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const { films, getFilms } = useStarWars();

  const onDetail = (url) => {
    const id = changeUrlFromId(url);
    navigate(`/films/${id}`);
  };

  useEffect(() => {
    const fetchFilms = async () => {
      try {
        setLoading(true);
        await getFilms();
      } catch (err) {
        setError("Ошибка при загрузке данных");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchFilms();
  }, [getFilms]);

  if (loading) return <p className={styles.loading}>Загрузка фильмов...</p>;
  if (error) return <p className={styles.error}>{error}</p>;

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Фильмы Star Wars</h1>
      <div className={styles.grid}>
        {films.map((film) => (
          <div
            key={film.episode_id}
            className={styles.card}
            onClick={() => onDetail(film.url)}
          >
            <h2 className={styles.name}>{film.title}</h2>
            <p className={styles.info}>
              <b>Эпизод:</b> {film.episode_id}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FilmsPage;
