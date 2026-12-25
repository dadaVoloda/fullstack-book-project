import { useUiStore, type TaskFilter } from '../store/ui';

const filters: { value: TaskFilter; label: string }[] = [
  { value: 'all', label: 'Все' },
  { value: 'active', label: 'Активные' },
  { value: 'done', label: 'Выполненные' },
];

export function FilterPanel() {
  const filter = useUiStore((state) => state.filter);
  const setFilter = useUiStore((state) => state.setFilter);

  return (
    <div className="filters">
      {filters.map((item) => (
        <button
          key={item.value}
          type="button"
          className={
            filter === item.value
              ? 'filter-button filter-button--active'
              : 'filter-button'
          }
          aria-pressed={filter === item.value}
          onClick={() => setFilter(item.value)}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}
