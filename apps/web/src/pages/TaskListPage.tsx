import {
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';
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

  const toggleMutation = useMutation({
    mutationFn: async (_id: string) => {
      await new Promise((resolve) => setTimeout(resolve, 400));
    },
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: ['tasks'] });
      const previous = queryClient.getQueryData<TaskItem[]>(['tasks']);

      updateTasks((current) =>
        current.map((task) =>
          task.id === id ? { ...task, done: !task.done } : task,
        ),
      );

      return { previous };
    },
    onError: (_error, _id, context) => {
      if (context?.previous) {
        queryClient.setQueryData(['tasks'], context.previous);
      }
    },
  });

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
    toggleMutation.mutate(id);
  }

  function removeTask(id: string) {
    updateTasks((current) => current.filter((task) => task.id !== id));
  }

  function moveTask(sourceId: string, targetId: string) {
    updateTasks((current) => {
      const from = current.findIndex((task) => task.id === sourceId);
      const to = current.findIndex((task) => task.id === targetId);
      if (from === -1 || to === -1 || from === to) return current;

      const next = [...current];
      const [moved] = next.splice(from, 1);
      if (!moved) return current;
      next.splice(to, 0, moved);
      return next;
    });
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
          onDropTask={moveTask}
        />
      )}
      <AddTaskForm onCreate={createTask} />
    </>
  );
}
