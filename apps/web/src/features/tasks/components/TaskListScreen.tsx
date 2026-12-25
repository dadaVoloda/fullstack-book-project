import {
  useCallback,
  useDeferredValue,
  useMemo,
  useState,
} from 'react';
import {
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';
import { AddTaskForm } from './AddTaskForm';
import { FilterPanel } from './FilterPanel';
import { TaskList } from './TaskList';
import { fetchTasks } from '../api';
import type { TaskFormValues, TaskItem } from '../model';
import { useUiStore } from '../store';

export function TaskListScreen() {
  const queryClient = useQueryClient();
  const filter = useUiStore((state) => state.filter);
  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query);
  const {
    data: tasks = [],
    isPending,
    isError,
    refetch,
  } = useQuery({
    queryKey: ['tasks'],
    queryFn: fetchTasks,
  });

  const updateTasks = useCallback(
    (updater: (current: TaskItem[]) => TaskItem[]) => {
      queryClient.setQueryData<TaskItem[]>(['tasks'], (current = []) =>
        updater(current),
      );
    },
    [queryClient],
  );

  const { mutate: toggleMutate } = useMutation({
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

  const createTask = useCallback(
    (values: TaskFormValues) => {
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
    },
    [updateTasks],
  );

  const toggleTask = useCallback(
    (id: string) => {
      toggleMutate(id);
    },
    [toggleMutate],
  );

  const removeTask = useCallback(
    (id: string) => {
      updateTasks((current) => current.filter((task) => task.id !== id));
    },
    [updateTasks],
  );

  const moveTask = useCallback(
    (sourceId: string, targetId: string) => {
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
    },
    [updateTasks],
  );

  const visibleTasks = useMemo(() => {
    const normalizedQuery = deferredQuery.trim().toLowerCase();

    return tasks.filter((task) => {
      if (filter === 'active' && task.done) return false;
      if (filter === 'done' && !task.done) return false;
      if (
        normalizedQuery &&
        !task.title.toLowerCase().includes(normalizedQuery)
      ) {
        return false;
      }
      return true;
    });
  }, [tasks, filter, deferredQuery]);

  if (isPending) return <p>Загрузка…</p>;
  if (isError) {
    return (
      <>
        <p>Не удалось загрузить задачи</p>
        <button type="button" onClick={() => void refetch()}>
          Повторить
        </button>
      </>
    );
  }

  return (
    <>
      <input
        type="search"
        className="task-search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Поиск задач"
        aria-label="Поиск задач"
      />
      <FilterPanel />
      {visibleTasks.length === 0 ? (
        <p>{tasks.length === 0 ? 'Пока пусто' : 'Ничего не найдено'}</p>
      ) : (
        <TaskList
          tasks={visibleTasks}
          onToggle={toggleTask}
          onRemove={removeTask}
          onDropTask={moveTask}
          onMoveTask={moveTask}
        />
      )}
      <AddTaskForm onCreate={createTask} />
    </>
  );
}
