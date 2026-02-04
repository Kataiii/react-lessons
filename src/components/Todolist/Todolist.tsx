import { ChangeEvent, useEffect, useState } from "react";
import { Task } from "../../mocks/tasks";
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
    fetch("https://e055eb3d585d9a27.mokky.dev/tasks", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    })
      .then((response) => response.json())
      .then((data) => {
        if (tab === Tabs.ALL) setTasks(data);
        else if (tab === Tabs.NOT_COMPLETED)
          setTasks(data.filter((task: Task) => task.isCompleted === "false"));
        else setTasks(data.filter((task: Task) => task.isCompleted === "true"));
        // setTasks(data);
        setIsLoading(false);
      })
      .catch((error) => console.log("Произошла ошибка ", error));
    setSearchParams({
      tab_tasks: tab,
    });
  }, []);

  useEffect(() => {
    console.log("SEARCH PARAMS ", searchParams.get("tab_tasks"));
    setTab(searchParams.get("tab_tasks") as Tabs);
  }, [searchParams]);

  useEffect(() => {
    setIsLoading(true);
    fetch("https://e055eb3d585d9a27.mokky.dev/tasks", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    })
      .then((response) => response.json())
      .then((data) => {
        if (tab === Tabs.ALL) setTasks(data);
        else if (tab === Tabs.NOT_COMPLETED)
          setTasks(data.filter((task: Task) => task.isCompleted === "false"));
        else setTasks(data.filter((task: Task) => task.isCompleted === "true"));
        // setTasks(data);
        setIsLoading(false);
      })
      .catch((error) => console.log("Произошла ошибка ", error));
    setIsLoading(false);
    // if (tab === Tabs.ALL) setTasks(tasksData);
    // else if (tab === Tabs.NOT_COMPLETED)
    //   setTasks(tasksData.filter((task) => !task.isCompleted));
    // else setTasks(tasksData.filter((task) => task.isCompleted));
  }, [tab]);

  const toggleTask = (id: number): void => {
    let task = tasks.find((t) => t.id === id);
    console.log("Id задачи ", id);
    console.log("Найденная задача ", task);

    if (task) {
      const isComplete: "true" | "false" =
        task.isCompleted === "true" ? "false" : "true";

      setTasks(
        [
          ...tasks.filter((task) => task.id !== id),
          { ...task, isCompleted: isComplete },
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

  const clickTaskHandler = async () => {
    try {
      const response = await fetch(
        "https://e055eb3d585d9a27.mokky.dev/tasks/1000",
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      console.log("RESPONSE ", response);
      const data = await response.json();
      console.log("DATA ", data);
    } catch (error) {
      console.log(error);
    }
  };

  const addNewTask = async () => {
    try {
      const response = await fetch("https://e055eb3d585d9a27.mokky.dev/tasks", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: "Новая задача",
          description:
            "The Distributed next generation model Компьютер offers reliable performance and concerned design",
          createdAt: "2026-07-12T17:19:28.354Z",
          dueDate: "2026-12-26T21:40:00.526Z",
          isCompleted: "false",
        }),
      });

      console.log("RESPONSE ", response);
      const data = await response.json();
      console.log("DATA ", data);
      setTasks([...tasks, data]);
    } catch (error) {
      console.log(error);
    }
  };

  if (isLoading) return <p>Идет загрузка, немного подождите...</p>;

  return (
    <div>
      <button onClick={clickTaskHandler}>
        Получить информацию о задаче в консоль
      </button>
      <button onClick={addNewTask}>Создать новую задачу</button>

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
          isCompleted={task.isCompleted === "true" ? true : false}
          onToogle={toggleTask}
          onDelete={deleteTask}
        />
      ))}
    </div>
  );
};

export default Todolist;
