
export type Task = {
  id: number;
  title: string;
  description: string;
  createdAt: string;
  dueDate: string;
  isCompleted: boolean;
}

export type UpdateTask = Partial<Task>;

export const tasks: Task[] = [
    {
      id: 1,
      title: "Подготовить отчет",
      description: "Составить квартальный отчет по продажам за Q1 2024",
      createdAt: "2024-01-15T10:30:00",
      dueDate: "2024-01-25T18:00:00",
      isCompleted: true
    },
    {
      id: 2,
      title: "Закончить проект",
      description: "Завершить разработку нового функционала для клиентского портала",
      createdAt: "2024-02-01T09:15:00",
      dueDate: "2024-03-15T17:00:00",
      isCompleted: false
    },
    {
      id: 3,
      title: "Купить продукты",
      description: "Молоко, хлеб, яйца, фрукты",
      createdAt: "2024-02-10T19:45:00",
      dueDate: "2024-02-11T20:00:00",
      isCompleted: true
    },
    {
      id: 4,
      title: "Записаться к врачу",
      description: "Плановый осмотр у терапевта",
      createdAt: "2024-02-12T14:20:00",
      dueDate: "2024-02-28T12:00:00",
      isCompleted: false
    },
    {
      id: 5,
      title: "Оплатить счета",
      description: "Коммунальные услуги, интернет, мобильная связь",
      createdAt: "2024-02-14T08:00:00",
      dueDate: "2024-02-20T23:59:00",
      isCompleted: false
    },
    {
      id: 6,
      title: "Прочитать книгу",
      description: "Дочитать 'Чистый код' Роберта Мартина",
      createdAt: "2024-01-20T11:10:00",
      dueDate: "2024-03-01T22:00:00",
      isCompleted: true
    },
    {
      id: 7,
      title: "Сходить в спортзал",
      description: "Тренировка по программе, 3 раза в неделю",
      createdAt: "2024-02-13T07:30:00",
      dueDate: "2024-02-29T21:00:00",
      isCompleted: false
    },
    {
      id: 8,
      title: "Подготовить презентацию",
      description: "Создать слайды для выступления на конференции",
      createdAt: "2024-02-05T13:45:00",
      dueDate: "2024-02-29T14:00:00",
      isCompleted: true
    },
    {
      id: 9,
      title: "Позвонить родителям",
      description: "Обсудить планы на выходные",
      createdAt: "2024-02-14T16:00:00",
      dueDate: "2024-02-17T19:00:00",
      isCompleted: false
    },
    {
      id: 10,
      title: "Обновить ПО",
      description: "Установить последние обновления на рабочий ноутбук",
      createdAt: "2024-02-09T10:00:00",
      dueDate: "2024-02-12T23:59:00",
      isCompleted: true
    }
  ];