import { ChangeEvent, useEffect, useState } from "react";
import { Task, tasks as tasksData } from "../../mocks/tasks";
import TaskCard from "../TaskCard/TaskCard";
import listing from "../../assets/listing.jpg";
import { useSearchParams } from "react-router-dom";

enum Tabs {
  ALL = "all",
  COMPLETED = "completed",
  NOT_COMPLETED = "not_completed",
}

// 1 При создании компонента таб задается если есть search параметр, иначе берется самый первый таб
// 2 useEffect добавляем в seactParam значение таба
// 3 при нажатии на кнопку изменения фильтра, меняется queryParam
// 4 при изменении queryParam меняется useState таба
// 5 при изменении таба фильтруются задачи

const Todolist: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [tab, setTab] = useState<Tabs>(
    (searchParams.get("tab_tasks") as Tabs) || Tabs.ALL
  );
  const [createTaskData, setCreateTaskData] = useState<
    Pick<Task, "title" | "description">
  >({
    title: "Подготовить отчет",
    description: "Составить квартальный отчет по продажам за Q1 2024",
  });

  useEffect(() => {
    console.log("Загружаем задачи");
    setTimeout(() => {
      if (tab === Tabs.ALL) setTasks(tasksData);
      else if (tab === Tabs.NOT_COMPLETED)
        setTasks(tasksData.filter((task) => !task.isCompleted));
      else setTasks(tasksData.filter((task) => task.isCompleted));
      setIsLoading(false);
    }, 2000);
    setSearchParams({
      tab_tasks: tab,
    });
  }, []);

  useEffect(() => {
    console.log("SEARCH PARAMS ", searchParams.get("tab_tasks"));
    setTab(searchParams.get("tab_tasks") as Tabs);
  }, [searchParams]);

  useEffect(() => {
    if (tab === Tabs.ALL) setTasks(tasksData);
    else if (tab === Tabs.NOT_COMPLETED)
      setTasks(tasksData.filter((task) => !task.isCompleted));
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
        <button onClick={() => setSearchParams({ tab_tasks: Tabs.ALL })}>
          Все
        </button>
        <button
          onClick={() => setSearchParams({ tab_tasks: Tabs.NOT_COMPLETED })}
        >
          Только невыполненные
        </button>
        <button onClick={() => setSearchParams({ tab_tasks: Tabs.COMPLETED })}>
          Только выполненные
        </button>
      </div>
      {/* <img src={listing}/> */}
      {/* <form>
        <input type="text" name="" onChange={changeName} />
        <input type="text" name="" />
      </form>
      <button onClick={addTask}>Добавить задачу</button> */}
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
