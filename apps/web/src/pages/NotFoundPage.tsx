import { Link } from 'react-router';

export function NotFoundPage() {
  return (
    <>
      <h2>Страница не найдена</h2>
      <Link to="/">Вернуться к задачам</Link>
    </>
  );
}
