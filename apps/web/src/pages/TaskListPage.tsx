import { AddTaskForm } from '../components/AddTaskForm';
import { TaskList } from '../components/TaskList';
import type { TaskItem } from '../components/Task';

type Status = 'loading' | 'error' | 'ready';

type TaskListPageProps = {
  tasks: TaskItem[];
  status: Status;
  onAdd: (title: string) => void;
  onToggle: (id: string) => void;
  onRemove: (id: string) => void;
};

export function TaskListPage({
  tasks,
  status,
  onAdd,
  onToggle,
  onRemove,
}: TaskListPageProps) {
  return (
    <>
      {status === 'loading' && <p>Загрузка…</p>}
      {status === 'error' && <p>Не удалось загрузить задачи</p>}
      {status === 'ready' && (
        <>
          {tasks.length === 0 ? (
            <p>Пока пусто</p>
          ) : (
            <TaskList tasks={tasks} onToggle={onToggle} onRemove={onRemove} />
          )}
          <AddTaskForm onAdd={onAdd} />
        </>
      )}
    </>
  );
}
