import { ChangeEvent, useEffect, useState } from "react";
import { Task, tasks as tasksData } from "../../mocks/tasks";
import TaskCard from "../TaskCard/TaskCard";
import listing from "../../assets/listing.jpg";

const Todolist: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [tab, setTab] = useState<number>(0);
  const [createTaskData, setCreateTaskData] = useState<
    Pick<Task, "title" | "description">
  >({
    title: "Подготовить отчет",
    description: "Составить квартальный отчет по продажам за Q1 2024",
  });

  useEffect(() => {
    console.log("Загружаем задачи");
    setTimeout(() => {
      setTasks(tasksData);
      setIsLoading(false);
    }, 2000);
  }, []);

  useEffect(() => {
    if (tab === 0) setTasks(tasksData);
    else if (tab === 1) setTasks(tasksData.filter((task) => !task.isCompleted));
    else setTasks(tasksData.filter((task) => task.isCompleted));
  }, [tab]);

  const toggleTask = (id: number): void => {
    let task = tasks.find((t) => t.id === id);
    console.log("Id задачи ", id);
    console.log("Найденная задача ", task);

    if (task) {
      setTasks(
        [
          ...tasks.filter((task) => task.id !== id),
          { ...task, isCompleted: !task.isCompleted },
        ].sort((a, b) => a.id - b.id)
      );
    }
  };

  const deleteTask = (id: number): void => {
    setTasks([...tasks.filter((task) => task.id !== id)]);
  };

  const addTask = () => {
    // setTasks([...tasks, createTaskData]);
    // setCreateTaskData({});
  };

  const changeName = (e: ChangeEvent<HTMLInputElement>) => {
    setCreateTaskData({ ...createTaskData, title: e.target.value });
  };

  if (isLoading) return <p>Идет загрузка, немного подождите...</p>;

  return (
    <div>
      <div>
        <button onClick={() => setTab(0)}>Все</button>
        <button onClick={() => setTab(1)}>Только невыполненные</button>
        <button onClick={() => setTab(2)}>Только выполненные</button>
      </div>
      {/* <img src={listing}/> */}
      <form>
        <input type="text" name="" onChange={changeName} />
        <input type="text" name="" />
      </form>
      <button onClick={addTask}>Добавить задачу</button>
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          id={task.id}
          title={task.title}
          description={task.description}
          dueDate={task.dueDate}
          isCompleted={task.isCompleted}
          onToogle={toggleTask}
          onDelete={deleteTask}
        />
      ))}
    </div>
  );
};

export default Todolist;
