import { FILTERS } from '../utils/todo.js';

const MESSAGES = {
  [FILTERS.ALL]: {
    message: 'Задач ще немає',
    hint: 'Додайте задачу вище, щоб почати!',
  },
  [FILTERS.ACTIVE]: {
    message: 'Немає активних задач',
    hint: 'Усі задачі виконано або список порожній.',
  },
  [FILTERS.COMPLETED]: {
    message: 'Немає виконаних задач',
    hint: 'Позначте задачу як виконану чекбоксом.',
  },
};

export default function EmptyState({ filter }) {
  const { message, hint } = MESSAGES[filter] ?? MESSAGES[FILTERS.ALL];

  return (
    <div className="todo-app__empty-state">
      <div className="empty-state__icon" aria-hidden="true">
        📝
      </div>
      <p className="empty-state__message">{message}</p>
      <p className="empty-state__hint">{hint}</p>
    </div>
  );
}
