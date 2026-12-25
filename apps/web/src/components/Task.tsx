type TaskProps = {
  title: string;
  done?: boolean;
};

export function Task({ title, done = false }: TaskProps) {
  return (
    <li className={done ? 'task task--done' : 'task'}>
      {title}
    </li>
  );
}
