type TaskCardProps = {
  id: number;
  title: string;
  description: string;
  dueDate: string;
  isCompleted: boolean;
  onToogle: (id: number) => void;
  onDelete: (id: number) => void;
};

const TaskCard: React.FC<TaskCardProps> = ({
  id,
  title,
  description,
  dueDate,
  isCompleted,
  onToogle,
  onDelete,
}) => {
  return (
    <div>
      <h3>
        №{id} {title}
      </h3>
      <p>{description}</p>
      <p>Дата выполнения: {dueDate}</p>
      <input
        type="checkbox"
        checked={isCompleted}
        onChange={() => onToogle(id)}
      />
      <button onClick={() => onDelete(id)}>Удалить</button>
    </div>
  );
};

export default TaskCard;
