import { FILTERS } from '../utils/todo.js';

const FILTER_OPTIONS = [
  { value: FILTERS.ALL, label: 'Усі' },
  { value: FILTERS.ACTIVE, label: 'Активні' },
  { value: FILTERS.COMPLETED, label: 'Виконані' },
];

// Вкладки фільтрації. Поточний фільтр зберігається в App,
// компонент лише повідомляє про вибір через onChange.
export default function FilterBar({ filter, onChange }) {
  return (
    <nav className="todo-app__filters" aria-label="Фільтрування задач">
      {FILTER_OPTIONS.map((option) => {
        const isActive = filter === option.value;
        return (
          <button
            key={option.value}
            type="button"
            className={`filter${isActive ? ' filter--active' : ''}`}
            aria-pressed={isActive}
            onClick={() => onChange(option.value)}
          >
            {option.label}
          </button>
        );
      })}
    </nav>
  );
}
