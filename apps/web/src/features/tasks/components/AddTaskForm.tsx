import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { FieldError } from '@/components/ui/FieldError';
import { taskSchema, type TaskFormValues } from '../model';

type AddTaskFormProps = {
  onCreate: (values: TaskFormValues) => Promise<void> | void;
};

export function AddTaskForm({ onCreate }: AddTaskFormProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<TaskFormValues>({
    resolver: zodResolver(taskSchema),
    defaultValues: { title: '', priority: 'normal' },
  });

  async function submit(values: TaskFormValues) {
    await onCreate(values);
    reset();
  }

  return (
    <form className="task-form" onSubmit={handleSubmit(submit)} noValidate>
      <div className="field">
        <label htmlFor="title">Название</label>
        <input
          id="title"
          {...register('title')}
          aria-invalid={errors.title ? 'true' : 'false'}
          aria-describedby={errors.title ? 'title-error' : undefined}
        />
        {errors.title && (
          <FieldError id="title-error" message={errors.title.message} />
        )}
      </div>

      <div className="field">
        <label htmlFor="priority">Приоритет</label>
        <select id="priority" {...register('priority')}>
          <option value="low">Низкий</option>
          <option value="normal">Обычный</option>
          <option value="high">Высокий</option>
        </select>
      </div>

      <div className="field">
        <label htmlFor="dueAt">Срок</label>
        <input id="dueAt" type="date" {...register('dueAt')} />
      </div>

      <button type="submit" disabled={isSubmitting}>
        Добавить
      </button>
    </form>
  );
}
