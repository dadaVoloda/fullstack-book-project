import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, test, vi } from 'vitest';
import { AddTaskForm } from './AddTaskForm';

test('показывает ошибку при пустом названии', async () => {
  const user = userEvent.setup();
  render(<AddTaskForm onCreate={vi.fn()} />);

  await user.click(screen.getByRole('button', { name: /добавить/i }));

  expect(await screen.findByText('Введите название')).toBeInTheDocument();
});

test('отдаёт значения формы', async () => {
  const user = userEvent.setup();
  const onCreate = vi.fn();

  render(<AddTaskForm onCreate={onCreate} />);

  await user.type(screen.getByLabelText('Название'), 'Купить молоко');
  await user.selectOptions(screen.getByLabelText('Приоритет'), 'high');
  await user.click(screen.getByRole('button', { name: /добавить/i }));

  expect(onCreate).toHaveBeenCalledTimes(1);
  expect(onCreate.mock.calls[0]?.[0]).toMatchObject({
    title: 'Купить молоко',
    priority: 'high',
  });
});
