import Todolist from "../components/Todolist/Todolist";
import { useTheme } from "../contexts/ThemeContext";

const TasksPage: React.FC = () => {
  const { theme } = useTheme();

  return (
    <>
      <p>Тема сейчас: {theme}</p>
      <Todolist />
    </>
  );
};

export default TasksPage;
