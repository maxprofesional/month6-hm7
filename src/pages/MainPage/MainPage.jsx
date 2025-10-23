import React from "react";
import { useNavigate } from "react-router-dom";
import styles from "./MainPage.module.css";

const MainPage = () => {
  const navigate = useNavigate();

  const features = [
    {
      title: "Фильмы",
      description:
        "Просматривай все фильмы с SWAPI: классические эпизоды, приквелы и спин-оффы.",
      img: "https://www.film.ru/sites/default/files/styles/thumb_600x400/public/filefield_paths/starwarssaga-blogroll-1653501853399.jpg",
      link: "/films",
    },
    {
      title: "Персонажи",
      description:
        "Узнай всё о героях и злодеях вселенной: их планеты, корабли и роли в саге.",
      img: "https://s0.rbk.ru/v6_top_pics/media/img/6/57/754616607575576.jpeg",
      link: "/peoples",
    },
    {
      title: "Планеты",
      description:
        "Исследуй миры Звёздных войн: климат, население и интересные факты.",
      img: "https://pm1.aminoapps.com/7097/7222e55476be52c2beac191624d3ae9777515d08r1-660-440v2_hq.jpg",
      link: "/planets",
    },
  ];

  return (
    <div className={styles.container}>
      <div className={styles.stars}></div>

      <section className={styles.hero}>
        <h1>Добро пожаловать в STARBASE</h1>
        <p>
          Исследуй галактику Звёздных войн с нашим приложением. Здесь ты можешь
          узнать всё о фильмах, персонажах и планетах вселенной!
        </p>
        <img
          src="https://cs5.pikabu.ru/post_img/big/2015/12/17/7/1450349828150661044.jpg"
          alt="Космос"
          className={styles.heroImage}
        />
      </section>

      <section className={styles.features}>
        {features.map((f) => (
          <div key={f.title} className={styles.featureCard}>
            <img src={f.img} alt={f.title} />
            <h2>{f.title}</h2>
            <p>{f.description}</p>
            <button
              className={styles.featureButton}
              onClick={() => navigate(f.link)}
            >
              Перейти
            </button>
          </div>
        ))}
      </section>

      <section className={styles.about}>
        <h2>О проекте</h2>
        <p>
          Это фанатский проект, использующий{" "}
          <a href="https://swapi.dev" target="_blank" rel="noreferrer">
            SWAPI
          </a>{" "}
          — публичный API по Star Wars. Все данные берутся напрямую из API.
        </p>
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0aW873utJhqmRff2CeBfITf8PYrg_W9zVTw&s"
          alt="Космический корабль"
        />
      </section>
    </div>
  );
};

export default MainPage;
