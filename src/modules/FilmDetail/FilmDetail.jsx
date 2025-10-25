import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Spin, Typography, Tag, Button } from "antd";
import { filmsApi } from "../../api/filmsApi";
import styles from "./filmDetail.module.css";
import { planetsApi } from "../../api/planetsApi";
import { useStarWars } from "../../store/starWars";
import { changeUrlFromId } from "../../utils/changeUrlFromId";

const { Title, Paragraph, Text } = Typography;

const FilmDetail = () => {
  const { id } = useParams();
  const [film, setFilm] = useState(null);
  const [loading, setLoading] = useState(true);
  const { characters, planets, getCharacters, getPlanets } = useStarWars();
  const [planetsId, setPlanetsId] = useState([]);
  const navigate = useNavigate();

  const NavPlanetDetail = (id) => {
    navigate(`/planet/${id}`);
  };

  useEffect(() => {
    const fetchFilm = async () => {
      try {
        console.log(id);
        const data = await filmsApi.getById(id);
        setFilm(data);
        await getPlanets();
        const idPlanets = data.planets.map((planet) => changeUrlFromId(planet));
        setPlanetsId(idPlanets);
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

  const renderTags = (items) =>
    items.map((item, index) => (
      <Tag key={index} color="blue">
        {item.split("/").filter(Boolean).pop()}
      </Tag>
    ));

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

      <div className={styles.section}>
        <strong>Characters:</strong>
        <div className={styles.tags}>{renderTags(film.characters)}</div>
      </div>

      <div className={styles.section}>
        <strong>Planets:</strong>
        <div className={styles.tags}>
          {planets.map((item) => {
            if (planetsId.includes(changeUrlFromId(item.url))) {
              return (
                <Button
                  onClick={() => NavPlanetDetail(changeUrlFromId(item.url))}
                  key={item?.url}
                >
                  {item?.name}
                </Button>
              );
            }
          })}
        </div>
      </div>

      <div className={styles.section}>
        <strong>Species:</strong>
        <div className={styles.tags}>{renderTags(film.species)}</div>
      </div>

      <div className={styles.section}>
        <strong>Starships:</strong>
        <div className={styles.tags}>{renderTags(film.starships)}</div>
      </div>

      <div className={styles.section}>
        <strong>Vehicles:</strong>
        <div className={styles.tags}>{renderTags(film.vehicles)}</div>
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
