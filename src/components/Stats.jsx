// Статистика рахується в App (дочернє значення від tasks) і приходить сюди props-ом.
export default function Stats({ stats }) {
  return (
    <section className="todo-app__stats" aria-label="Статистика задач">
      <div className="stat">
        <div className="stat__value">{stats.active}</div>
        <div className="stat__label">Активні</div>
      </div>
      <div className="stat">
        <div className="stat__value">{stats.completed}</div>
        <div className="stat__label">Виконані</div>
      </div>
      <div className="stat">
        <div className="stat__value">{stats.total}</div>
        <div className="stat__label">Усього</div>
      </div>
    </section>
  );
}
