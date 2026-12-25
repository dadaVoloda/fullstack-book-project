import { useState } from 'react';
import { AddTaskForm } from './components/AddTaskForm';
import { Header } from './components/Header';
import { TaskList } from './components/TaskList';
import type { TaskItem } from './components/Task';

const initialTasks: TaskItem[] = [
  { id: '1', title: 'Купить молоко', done: false },
  { id: '2', title: 'Позвонить маме', done: true },
];

export default function App() {
  const [tasks, setTasks] = useState<TaskItem[]>(initialTasks);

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
    </div>
  );
}
