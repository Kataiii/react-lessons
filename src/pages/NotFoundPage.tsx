import { Link } from "react-router-dom";
import { MAIN_URL } from "../types/paths";

export const NotFoundPage: React.FC = () => {
  return (
    <>
      <p>Ошибка 404. Страница не найдена</p>
      <Link to={MAIN_URL}>Вернуться на главную</Link>
    </>
  );
};
