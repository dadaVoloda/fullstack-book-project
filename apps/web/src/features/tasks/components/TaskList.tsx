import { Task } from './Task';
import type { TaskItem } from '../model';

type TaskListProps = {
  tasks: TaskItem[];
  onToggle: (id: string) => void;
  onRemove: (id: string) => void;
  onDropTask: (sourceId: string, targetId: string) => void;
};

export function TaskList({
  tasks,
  onToggle,
  onRemove,
  onDropTask,
}: TaskListProps) {
  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <Task
          key={task.id}
          task={task}
          onToggle={onToggle}
          onRemove={onRemove}
          onDropTask={onDropTask}
        />
      ))}
    </ul>
  );
}
