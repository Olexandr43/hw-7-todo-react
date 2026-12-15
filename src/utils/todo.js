// Чисті функції роботи зі списком задач.
// Не залежать від React і DOM, тому їх легко перевіряти автоматичними тестами
// (і саме ці функції в HTML-версії виконували модулі State / Handlers).

export const FILTERS = {
  ALL: 'all',
  ACTIVE: 'active',
  COMPLETED: 'completed',
};

export const STORAGE_KEY = 'todo-app-tasks';

export function createTask(text, id = undefined) {
  return {
    id:
      id ??
      (typeof crypto !== 'undefined' && crypto.randomUUID
        ? crypto.randomUUID()
        : Date.now().toString(36) + Math.random().toString(36).slice(2)),
    text: text.trim(),
    completed: false,
    createdAt: new Date().toISOString(),
  };
}

export function addTask(tasks, text) {
  const trimmed = text.trim();
  if (!trimmed) return tasks;
  return [...tasks, createTask(trimmed)];
}

export function toggleTask(tasks, id) {
  return tasks.map((task) =>
    task.id === id ? { ...task, completed: !task.completed } : task,
  );
}

export function deleteTask(tasks, id) {
  return tasks.filter((task) => task.id !== id);
}

export function updateTaskText(tasks, id, text) {
  const trimmed = text.trim();
  if (!trimmed) return tasks;
  return tasks.map((task) =>
    task.id === id ? { ...task, text: trimmed } : task,
  );
}

export function setAllCompleted(tasks, completed) {
  return tasks.map((task) => ({ ...task, completed }));
}

export function clearCompleted(tasks) {
  return tasks.filter((task) => !task.completed);
}

export function filterTasks(tasks, filter) {
  switch (filter) {
    case FILTERS.ACTIVE:
      return tasks.filter((task) => !task.completed);
    case FILTERS.COMPLETED:
      return tasks.filter((task) => task.completed);
    default:
      return tasks;
  }
}

export function getStats(tasks) {
  const completed = tasks.filter((task) => task.completed).length;
  return {
    active: tasks.length - completed,
    completed,
    total: tasks.length,
  };
}
