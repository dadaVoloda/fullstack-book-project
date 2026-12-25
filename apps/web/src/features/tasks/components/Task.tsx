import { memo } from 'react';
import { Link } from 'react-router';
import type { TaskItem } from '../model';

type TaskProps = {
  task: TaskItem;
  onToggle: (id: string) => void;
  onRemove: (id: string) => void;
  onDropTask: (sourceId: string, targetId: string) => void;
  onMoveTask: (sourceId: string, targetId: string) => void;
  prevId?: string;
  nextId?: string;
};

export const Task = memo(function Task({
  task,
  onToggle,
  onRemove,
  onDropTask,
  onMoveTask,
  prevId,
  nextId,
}: TaskProps) {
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
        aria-label={`Переместить задачу ${task.title} выше`}
        disabled={!prevId}
        onClick={() => {
          if (prevId) onMoveTask(task.id, prevId);
        }}
      >
        ↑
      </button>
      <button
        type="button"
        aria-label={`Переместить задачу ${task.title} ниже`}
        disabled={!nextId}
        onClick={() => {
          if (nextId) onMoveTask(task.id, nextId);
        }}
      >
        ↓
      </button>

      <button
        type="button"
        aria-label={`Удалить задачу ${task.title}`}
        onClick={() => onRemove(task.id)}
      >
        ×
      </button>
    </li>
  );
});
