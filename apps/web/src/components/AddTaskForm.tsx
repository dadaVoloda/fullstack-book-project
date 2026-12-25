import { useState, type FormEvent } from 'react';

export function AddTaskForm() {
  const [title, setTitle] = useState('');

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    console.log('Новая задача:', title);
    setTitle('');
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        placeholder="Новая задача"
        aria-label="Новая задача"
      />
      <button type="submit">Добавить</button>
    </form>
  );
}
