import React, { useEffect, useState } from "react";
import { filmsApi } from "../../api/filmsApi";
import styles from "./filmsPage.module.css";
import { useNavigate } from "react-router-dom";

const FilmsPage = () => {
  const [films, setFilms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  function onDetail(url) {
    const id = url.split("/").filter(Boolean).pop();
    navigate(`/films/${id}`);
  }

  useEffect(() => {
    async function fetchFilms() {
      try {
        setLoading(true);
        const res = await filmsApi.getAll();
        console.log(res.data.results);
        if (res.data && res.data.results) {
          setFilms(res.data.results);
        } else {
          setError("Не удалось получить список фильмов");
        }
      } catch (err) {
        setError("Ошибка при загрузке данных");
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    fetchFilms();
  }, []);

  if (loading) return <p className={styles.loading}>Загрузка фильмов...</p>;
  if (error) return <p className={styles.error}>{error}</p>;

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Фильмы Star Wars</h1>
      <div className={styles.grid}>
        {films.map((film) => (
          <div
            onClick={() => onDetail(film.url)}
            key={film.episode_id}
            className={styles.card}
          >
            <h2>{film.title}</h2>
            <p>
              <b>Эпизод:</b> {film.episode_id}
            </p>
            <p className={styles.desc}>{film.opening_crawl.slice(0, 150)}...</p>
            <p>
              <b>Режиссёр:</b> {film.director}
            </p>
            <p>
              <b>Дата выхода:</b> {film.release_date}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FilmsPage;
