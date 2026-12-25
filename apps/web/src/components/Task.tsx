import { Link } from 'react-router';
import type { TaskPriority } from '../schemas/task';

export type TaskItem = {
  id: string;
  title: string;
  done: boolean;
  priority: TaskPriority;
  dueAt?: string;
};

type TaskProps = {
  task: TaskItem;
  onToggle: (id: string) => void;
  onRemove: (id: string) => void;
  onDropTask: (sourceId: string, targetId: string) => void;
};

export function Task({ task, onToggle, onRemove, onDropTask }: TaskProps) {
  return (
    <li
      className={task.done ? 'task task--done' : 'task'}
      draggable
      onDragStart={(event) => {
        event.dataTransfer.setData('text/plain', task.id);
      }}
      onDragOver={(event) => event.preventDefault()}
      onDrop={(event) => {
        event.preventDefault();
        const sourceId = event.dataTransfer.getData('text/plain');
        if (sourceId) onDropTask(sourceId, task.id);
      }}
    >
      <label>
        <input
          type="checkbox"
          checked={task.done}
          onChange={() => onToggle(task.id)}
        />
        {task.title}
      </label>

      <Link to={`/tasks/${task.id}`}>Открыть</Link>

      <button
        type="button"
        aria-label={`Удалить задачу ${task.title}`}
        onClick={() => onRemove(task.id)}
      >
        ×
      </button>
    </li>
  );
}
