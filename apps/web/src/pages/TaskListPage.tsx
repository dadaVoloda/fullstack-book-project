import { useQuery, useQueryClient } from '@tanstack/react-query';
import { AddTaskForm } from '../components/AddTaskForm';
import { FilterPanel } from '../components/FilterPanel';
import { TaskList } from '../components/TaskList';
import type { TaskItem } from '../components/Task';
import type { TaskFormValues } from '../schemas/task';
import { useUiStore } from '../store/ui';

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
  const filter = useUiStore((state) => state.filter);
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

  const visibleTasks = tasks.filter((task) => {
    if (filter === 'active') return !task.done;
    if (filter === 'done') return task.done;
    return true;
  });

  return (
    <>
      <FilterPanel />
      {visibleTasks.length === 0 ? (
        <p>Пока пусто</p>
      ) : (
        <TaskList
          tasks={visibleTasks}
          onToggle={toggleTask}
          onRemove={removeTask}
        />
      )}
      <AddTaskForm onCreate={createTask} />
    </>
  );
}
