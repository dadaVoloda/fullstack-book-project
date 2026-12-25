import { useNavigate, useParams } from 'react-router';

export function TaskPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  if (!id) return <p>Задача не найдена</p>;

  return (
    <>
      <h2>Задача {id}</h2>
      <p>Данные задачи появятся в части 5.</p>
      <button type="button" onClick={() => navigate('/')}>
        Назад к списку
      </button>
    </>
  );
}
