import { useEffect } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { MAIN_URL, TASKS_URL } from "../types/paths";

export const TaskPage: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate(); // для перехода на новый url
  const location = useLocation(); // для просмотра текущего url страницы

  useEffect(() => {
    console.log("Должна начаться новая загрузка данных для задачи ", id);
    console.log("!!!!!!!!!!!!!!!!!!!!!!!!!");
  }, []);

  useEffect(() => {
    console.log("Должна начаться новая загрузка данных для задачи ", id);
    console.log("LOCATION ", location);
  }, [id]);

  const clickHandler = () => {
    navigate(MAIN_URL, {
      state: {
        name: "task",
        age: 10,
      },
    });
  };

  return (
    <>
      <p>Страница задачи #{id}</p>
      <Link to={`${TASKS_URL}/${Number(id ?? 1) + 1}`}>
        Перейти на следующую задачу
      </Link>
      <button onClick={clickHandler}>Перейти с помощью хука</button>
    </>
  );
};

export default TaskPage;
