import type { TaskItem } from './model';

export async function fetchTasks({
  signal,
}: {
  signal: AbortSignal;
}): Promise<TaskItem[]> {
  const response = await fetch('/tasks.json', { signal });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);

  const data: TaskItem[] = await response.json();
  return data;
}
