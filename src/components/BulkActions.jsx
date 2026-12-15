// Масові дії. Кнопки недоступні, коли відповідний список порожній:
// «позначити все виконаним» — коли немає активних,
// «позначити все активним» / «очистити виконані» — коли немає виконаних.
export default function BulkActions({
  stats,
  onMarkAllComplete,
  onMarkAllActive,
  onClearCompleted,
}) {
  return (
    <section className="todo-app__bulk-actions" aria-label="Масові дії">
      <button
        type="button"
        className="bulk-action bulk-action--complete"
        onClick={onMarkAllComplete}
        disabled={stats.active === 0}
      >
        Позначити все виконаним
      </button>
      <button
        type="button"
        className="bulk-action bulk-action--active"
        onClick={onMarkAllActive}
        disabled={stats.completed === 0}
      >
        Позначити все активним
      </button>
      <button
        type="button"
        className="bulk-action bulk-action--clear"
        onClick={onClearCompleted}
        disabled={stats.completed === 0}
      >
        Очистити виконані
      </button>
    </section>
  );
}
