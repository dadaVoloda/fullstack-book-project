import { AddTaskForm } from './components/AddTaskForm';
import { Header } from './components/Header';
import { TaskList } from './components/TaskList';

const tasks = [
  { id: '1', title: 'Купить молоко', done: false },
  { id: '2', title: 'Позвонить маме', done: true },
];

export default function App() {
  return (
    <div className="app">
      <Header />
      <TaskList tasks={tasks} />
      <AddTaskForm />
    </div>
  );
}
