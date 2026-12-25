import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { expect, test, vi } from 'vitest';
import { Task } from './Task';

const task = {
  id: '1',
  title: 'Купить молоко',
  done: false,
  priority: 'normal' as const,
};

test('сообщает об отметке задачи', async () => {
  const user = userEvent.setup();
  const onToggle = vi.fn();
  const onRemove = vi.fn();

  render(
    <MemoryRouter>
      <Task
        task={task}
        onToggle={onToggle}
        onRemove={onRemove}
        onDropTask={vi.fn()}
      />
    </MemoryRouter>,
  );

  await user.click(screen.getByRole('checkbox', { name: /купить молоко/i }));

  expect(onToggle).toHaveBeenCalledWith('1');
});

test('сообщает об удалении задачи', async () => {
  const user = userEvent.setup();
  const onToggle = vi.fn();
  const onRemove = vi.fn();

  render(
    <MemoryRouter>
      <Task
        task={task}
        onToggle={onToggle}
        onRemove={onRemove}
        onDropTask={vi.fn()}
      />
    </MemoryRouter>,
  );

  await user.click(
    screen.getByRole('button', { name: /удалить задачу купить молоко/i }),
  );

  expect(onRemove).toHaveBeenCalledWith('1');
});
