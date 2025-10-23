import { BrowserRouter, Route, RouterProvider, Routes } from "react-router-dom";
import "./App.css";
import MainPage from "./pages/MainPage/MainPage";
import { ConfigProvider } from "antd";
import { router } from "./utils/router.jsx";

function App() {
  return (
    <ConfigProvider>
      <RouterProvider router={router} />
    </ConfigProvider>
  );
}

export default App;
