import React, { useEffect, useState } from "react";
import { Card, Typography, Tag, Divider } from "antd";
import { useParams } from "react-router-dom";
import { useStarWars } from "../../store/starWars";
import { changeUrlFromId } from "../../utils/changeUrlFromId";
import style from "./peopleDetail.module.css";
import { peopleApi } from "../../api/peoplesApi";

const { Title, Text } = Typography;

const PeopleDetail = () => {
  const { idPerson } = useParams();
  const [person, setPerson] = useState(null);

  useEffect(() => {
    const fetchPerson = async () => {
      try {
        const data = await peopleApi.getById(idPerson);
        setPerson(data);
      } catch (error) {
        console.error("Ошибка при загрузке персонажа:", error);
      }
    };
    fetchPerson();
  }, [idPerson]);

  if (!person) return <Text>Загрузка...</Text>;

  const renderTags = (items, color = "blue") =>
    items.length > 0 ? (
      items.map((url, idx) => (
        <Tag color={color} key={idx}>
          {url.split("/").filter(Boolean).pop()}
        </Tag>
      ))
    ) : (
      <Text>Нет данных</Text>
    );

  return (
    <div className={style.container}>
      <Card className={style.card} variant="borderless">
        <h1 level={2}>{person.name}</h1>

        <Divider />

        <div className={style.info}>
          <div>
            <strong>Height:</strong> {person.height} cm
          </div>
          <div>
            <strong>Mass:</strong> {person.mass} kg
          </div>
          <dvi>
            <strong>Hair Color:</strong> {person.hair_color}
          </dvi>
          <div>
            <strong>Skin Color:</strong> {person.skin_color}
          </div>
          <div>
            <strong>Eye Color:</strong> {person.eye_color}
          </div>
          <div>
            <strong>Birth Year:</strong> {person.birth_year}
          </div>
          <div>
            <strong>Gender:</strong> {person.gender}
          </div>
          <div>
            <strong>Homeworld:</strong> {changeUrlFromId(person.homeworld)}
          </div>
        </div>

        <Divider />

        <div className={style.section}>
          <strong>Films:</strong>
          <div className={style.tags}>{renderTags(person.films, "gold")}</div>
        </div>

        <Divider />

        <div className={style.section}>
          <strong>Vehicles:</strong>
          <div className={style.tags}>
            {renderTags(person.vehicles, "purple")}
          </div>
        </div>

        <Divider />

        <div className={style.section}>
          <strong>Starships:</strong>
          <div className={style.tags}>
            {renderTags(person.starships, "cyan")}
          </div>
        </div>
      </Card>
    </div>
  );
};

export default PeopleDetail;
