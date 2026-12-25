import { Task } from './Task';

type TaskItem = {
  id: string;
  title: string;
  done?: boolean;
};

type TaskListProps = {
  tasks: TaskItem[];
};

export function TaskList({ tasks }: TaskListProps) {
  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <Task key={task.id} title={task.title} done={task.done} />
      ))}
    </ul>
  );
}
