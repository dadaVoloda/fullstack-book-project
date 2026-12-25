import { useQuery, useQueryClient } from '@tanstack/react-query';
import { AddTaskForm } from '../components/AddTaskForm';
import { TaskList } from '../components/TaskList';
import type { TaskItem } from '../components/Task';
import type { TaskFormValues } from '../schemas/task';

async function fetchTasks({
  signal,
}: {
  signal: AbortSignal;
}): Promise<TaskItem[]> {
  const response = await fetch('/tasks.json', { signal });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);

  const data: TaskItem[] = await response.json();
  return data;
}

export function TaskListPage() {
  const queryClient = useQueryClient();
  const {
    data: tasks = [],
    isPending,
    isError,
  } = useQuery({
    queryKey: ['tasks'],
    queryFn: fetchTasks,
  });

  function updateTasks(updater: (current: TaskItem[]) => TaskItem[]) {
    queryClient.setQueryData<TaskItem[]>(['tasks'], (current = []) =>
      updater(current),
    );
  }

  function createTask(values: TaskFormValues) {
    updateTasks((current) => [
      ...current,
      {
        id: crypto.randomUUID(),
        title: values.title,
        done: false,
        priority: values.priority,
        dueAt: values.dueAt || undefined,
      },
    ]);
  }

  function toggleTask(id: string) {
    updateTasks((current) =>
      current.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task,
      ),
    );
  }

  function removeTask(id: string) {
    updateTasks((current) => current.filter((task) => task.id !== id));
  }

  if (isPending) return <p>Загрузка…</p>;
  if (isError) return <p>Не удалось загрузить задачи</p>;

  return (
    <>
      {tasks.length === 0 ? (
        <p>Пока пусто</p>
      ) : (
        <TaskList tasks={tasks} onToggle={toggleTask} onRemove={removeTask} />
      )}
      <AddTaskForm onCreate={createTask} />
    </>
  );
}
