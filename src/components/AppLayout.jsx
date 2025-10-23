import { Layout, Menu } from "antd";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import styles from "./AppLayout.module.css";

const { Header, Content, Footer } = Layout;

const AppLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const items = [
    { key: "/", label: "Главная" },
    { key: "/films", label: "Фильмы" },
    { key: "/peoples", label: "Персонажи" },
    { key: "/planets", label: "Планеты" },
    { key: "/about", label: "О проекте" },
  ];

  return (
    <Layout className={styles.layout}>
      <Header className={styles.header}>
        <div className={styles.logo}>
          STAR<span className={styles.logoWhite}>BASE</span>
        </div>

        <Menu
          theme="dark"
          mode="horizontal"
          selectedKeys={[location.pathname]}
          items={items}
          onClick={(e) => navigate(e.key)}
          className={styles.menu}
        />
      </Header>

      <Content className={styles.content}>
        <div className={styles.contentBox}>
          <Outlet />
        </div>
      </Content>

      <Footer className={styles.footer}>
        STARBASE ©{new Date().getFullYear()} — Data from SWAPI
      </Footer>
    </Layout>
  );
};

export default AppLayout;
