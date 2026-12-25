import { z } from 'zod';

export const taskSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, 'Введите название')
    .max(100, 'Слишком длинное название'),
  priority: z.enum(['low', 'normal', 'high']),
  dueAt: z.string().optional(),
});

export type TaskFormValues = z.infer<typeof taskSchema>;
export type TaskPriority = TaskFormValues['priority'];

export type TaskItem = {
  id: string;
  title: string;
  done: boolean;
  priority: TaskPriority;
  dueAt?: string;
};
