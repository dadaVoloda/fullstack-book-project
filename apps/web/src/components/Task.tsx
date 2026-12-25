import { useState } from 'react';

type TaskProps = {
  title: string;
  done?: boolean;
};

export function Task({ title, done = false }: TaskProps) {
  const [isDone, setIsDone] = useState(done);

  return (
    <li className={isDone ? 'task task--done' : 'task'}>
      <label>
        <input
          type="checkbox"
          checked={isDone}
          onChange={(event) => setIsDone(event.target.checked)}
        />
        {title}
      </label>
    </li>
  );
}
