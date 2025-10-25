import React, { useEffect, useState } from "react";
import { Card, Typography, Tag, Divider, Spin } from "antd";
import styles from "./planetDetail.module.css";
import { useParams } from "react-router-dom";
import { planetsApi } from "../../api/planetsApi";

const { Title, Text } = Typography;

const PlanetDetail = () => {
  const [planet, setPlanet] = useState(null);
  const [loading, setLoading] = useState(true);
  const { idPlanet } = useParams();

  useEffect(() => {
    const fetchPlanet = async () => {
      try {
        const data = await planetsApi.getById(idPlanet);
        setPlanet(data);
      } catch (error) {
        console.error("Ошибка при загрузке планеты:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPlanet();
  }, [idPlanet]);

  if (loading)
    return (
      <div className={styles.centered}>
        <Spin size="large" />
      </div>
    );

  if (!planet)
    return (
      <div className={styles.centered}>
        <Text type="danger">Не удалось загрузить данные о планете</Text>
      </div>
    );

  return (
    <div className={styles.container}>
      <Card className={styles.card} variant="borderless">
        <Title level={2}>{planet.name}</Title>

        <Divider />

        <div className={styles.info}>
          <Text>
            <strong>Rotation Period:</strong> {planet.rotation_period} hours
          </Text>
          <Text>
            <strong>Orbital Period:</strong> {planet.orbital_period} days
          </Text>
          <Text>
            <strong>Diameter:</strong> {planet.diameter} km
          </Text>
          <Text>
            <strong>Climate:</strong> {planet.climate}
          </Text>
          <Text>
            <strong>Gravity:</strong> {planet.gravity}
          </Text>
          <Text>
            <strong>Terrain:</strong> {planet.terrain}
          </Text>
          <Text>
            <strong>Surface Water:</strong> {planet.surface_water}%
          </Text>
          <Text>
            <strong>Population:</strong> {planet.population}
          </Text>
        </div>

        <Divider />

        <div className={styles.section}>
          <strong>Residents:</strong>
          <div className={styles.tags}>
            {planet.residents && planet.residents.length > 0 ? (
              planet.residents.map((url, idx) => (
                <Tag color="blue" key={idx}>
                  {url.split("/").filter(Boolean).pop()}
                </Tag>
              ))
            ) : (
              <Text>No residents</Text>
            )}
          </div>
        </div>

        <Divider />

        <div className={styles.section}>
          <strong>Films:</strong>
          <div className={styles.tags}>
            {planet.films && planet.films.length > 0 ? (
              planet.films.map((url, idx) => (
                <Tag color="gold" key={idx}>
                  {url.split("/").filter(Boolean).pop()}
                </Tag>
              ))
            ) : (
              <Text>No films</Text>
            )}
          </div>
        </div>
      </Card>
    </div>
  );
};

export default PlanetDetail;
