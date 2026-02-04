
export type Task = {
  id: number;
  title: string;
  description: string;
  createdAt: string;
  dueDate: string;
  isCompleted: 'true' | 'false';
}

export type UpdateTask = Partial<Task>;
