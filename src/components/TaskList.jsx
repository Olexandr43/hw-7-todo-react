import EmptyState from './EmptyState.jsx';
import TaskItem from './TaskItem.jsx';

// Список відфільтрованих задач. Якщо фільтр нічого не показує — EmptyState
// з підказкою саме для цього фільтра (а не загальний «список порожній»).
export default function TaskList({
  tasks,
  filter,
  onToggle,
  onDelete,
  onEdit,
}) {
  if (tasks.length === 0) {
    return <EmptyState filter={filter} />;
  }

  return (
    <ul className="todo-app__task-list" aria-label="Список задач">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </ul>
  );
}
