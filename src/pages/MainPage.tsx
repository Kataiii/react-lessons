import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { TASKS_URL } from "../types/paths";

const MainPage: React.FC = () => {
  const location = useLocation();

  useEffect(() => {
    console.log(location);
  }, []);

  return (
    <>
      <p>Главная страница</p>
      <Link to={TASKS_URL}>Перейти к TODO лист</Link>
    </>
  );
};

export default MainPage;
