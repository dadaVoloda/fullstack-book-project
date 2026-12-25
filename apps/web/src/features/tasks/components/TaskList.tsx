import { Task } from './Task';
import type { TaskItem } from '../model';

type TaskListProps = {
  tasks: TaskItem[];
  onToggle: (id: string) => void;
  onRemove: (id: string) => void;
  onDropTask: (sourceId: string, targetId: string) => void;
  onMoveTask: (sourceId: string, targetId: string) => void;
};

export function TaskList({
  tasks,
  onToggle,
  onRemove,
  onDropTask,
  onMoveTask,
}: TaskListProps) {
  return (
    <ul className="task-list">
      {tasks.map((task, index) => (
        <Task
          key={task.id}
          task={task}
          onToggle={onToggle}
          onRemove={onRemove}
          onDropTask={onDropTask}
          onMoveTask={onMoveTask}
          prevId={tasks[index - 1]?.id}
          nextId={tasks[index + 1]?.id}
        />
      ))}
    </ul>
  );
}
