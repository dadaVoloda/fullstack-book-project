import { useEffect, useState } from 'react';
import { AddTaskForm } from './components/AddTaskForm';
import { Header } from './components/Header';
import { TaskList } from './components/TaskList';
import type { TaskItem } from './components/Task';

type Status = 'loading' | 'error' | 'ready';

export default function App() {
  const [tasks, setTasks] = useState<TaskItem[]>([]);
  const [status, setStatus] = useState<Status>('loading');

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        const response = await fetch('/tasks.json', {
          signal: controller.signal,
        });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);

        const data: TaskItem[] = await response.json();
        setTasks(data);
        setStatus('ready');
      } catch (error) {
        if (controller.signal.aborted) return;
        console.error(error);
        setStatus('error');
      }
    }

    load();

    return () => controller.abort();
  }, []);

  function addTask(title: string) {
    setTasks((current) => [
      ...current,
      { id: crypto.randomUUID(), title, done: false },
    ]);
  }

  function toggleTask(id: string) {
    setTasks((current) =>
      current.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task,
      ),
    );
  }

  function removeTask(id: string) {
    setTasks((current) => current.filter((task) => task.id !== id));
  }

  return (
    <div className="app">
      <Header />
      {status === 'loading' && <p>Загрузка…</p>}
      {status === 'error' && <p>Не удалось загрузить задачи</p>}
      {status === 'ready' && (
        <>
          {tasks.length === 0 ? (
            <p>Пока пусто</p>
          ) : (
            <TaskList
              tasks={tasks}
              onToggle={toggleTask}
              onRemove={removeTask}
            />
          )}
          <AddTaskForm onAdd={addTask} />
        </>
      )}
    </div>
  );
}
