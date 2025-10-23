import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { filmsApi } from "../../api/filmsApi";
import styles from "FilmDetail.module.css";
import { Spin, Typography, Tag } from "antd";

const { Title, Paragraph, Text } = Typography;

const FilmDetail = () => {
  console.log("Detail");
  const { id } = useParams();
  const [film, setFilm] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFilm = async () => {
      try {
        const data = await filmsApi.getById(id);
        setFilm(data.data);
      } catch (error) {
        console.error("Ошибка при загрузке фильма:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchFilm();
  }, [id]);

  if (loading)
    return (
      <div className={styles.centered}>
        <Spin size="large" />
      </div>
    );

  if (!film)
    return (
      <div className={styles.centered}>
        <Text type="danger">Не удалось загрузить данные о фильме</Text>
      </div>
    );

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <Title className={styles.title}>{film.title}</Title>
        <Tag color="gold">Episode {film.episode_id}</Tag>
      </div>

      <Paragraph className={styles.crawl}>{film.opening_crawl}</Paragraph>

      <div className={styles.info}>
        <Text>
          <strong>Director:</strong> {film.director}
        </Text>
        <Text>
          <strong>Producer:</strong> {film.producer}
        </Text>
        <Text>
          <strong>Release date:</strong> {film.release_date}
        </Text>
      </div>

      <div className={styles.imageWrapper}>
        <img
          src={`https://starwars-visualguide.com/assets/img/films/${film.episode_id}.jpg`}
          alt={film.title}
          className={styles.poster}
          onError={(e) => {
            e.target.src = "https://placehold.co/600x400?text=Star+Wars";
          }}
        />
      </div>
    </div>
  );
};

export default FilmDetail;
