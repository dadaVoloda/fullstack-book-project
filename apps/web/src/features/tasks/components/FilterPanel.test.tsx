import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, expect, test } from 'vitest';
import { FilterPanel } from './FilterPanel';
import { useUiStore } from '../store';

beforeEach(() => {
  useUiStore.setState({ filter: 'all' });
});

test('переключает фильтр и отмечает активную кнопку', async () => {
  const user = userEvent.setup();
  render(<FilterPanel />);

  const allButton = screen.getByRole('button', { name: 'Все' });
  const doneButton = screen.getByRole('button', { name: 'Выполненные' });
  expect(allButton).toHaveAttribute('aria-pressed', 'true');

  await user.click(doneButton);

  expect(useUiStore.getState().filter).toBe('done');
  expect(doneButton).toHaveAttribute('aria-pressed', 'true');
  expect(allButton).toHaveAttribute('aria-pressed', 'false');
});
