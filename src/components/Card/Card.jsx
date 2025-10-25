import { Card, Typography } from "antd";
import styles from "./cart.module.css";

const { Title, Text } = Typography;

const PlanetCard = ({ name, climate, terrain, onDetailPlanet, url }) => {
  return (
    <Card onClick={() => onDetailPlanet(url)} className={styles.card} hoverable>
      <Title level={3} className={styles.name}>
        {name}
      </Title>
      <Text className={styles.info}>Climate: {climate}</Text>
      <Text className={styles.info}>Terrain: {terrain}</Text>
    </Card>
  );
};

export default PlanetCard;
