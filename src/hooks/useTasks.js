import { useState } from 'react';
import {
  STORAGE_KEY,
  addTask as addTaskToList,
  clearCompleted as clearCompletedInList,
  deleteTask as deleteTaskFromList,
  setAllCompleted,
  toggleTask as toggleTaskInList,
  updateTaskText as updateTaskTextInList,
} from '../utils/todo.js';

// Зчитуємо задачі один раз при старті (той самий ключ localStorage,
// що й в HTML-версії, тож раніше збережені задачі не губляться).
function loadInitialTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

// Стан застосунку живе в React (useState), а не в DOM / глобальних змінних.
// Цей хук інкапсулює список задач і всі операції над ним.
export function useTasks() {
  const [tasks, setTasks] = useState(loadInitialTasks);
  const [storageError, setStorageError] = useState('');

  // Кожна зміна списку: оновлюємо стан React і одразу зберігаємо новий
  // список (аналог Storage.save() в HTML-версії). Якщо збереження не вдалося
  // (наприклад, переповнений localStorage) — показуємо помилку в інтерфейсі.
  const mutate = (updater) => {
    const nextTasks = updater(tasks);
    setTasks(nextTasks);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextTasks));
      setStorageError('');
    } catch {
      setStorageError(
        'Не вдалося зберегти задачі. Зміни можуть не зберегтися після перезавантаження сторінки.',
      );
    }
  };

  const addTask = (text) => mutate((prev) => addTaskToList(prev, text));
  const toggleTask = (id) =>
    mutate((prev) => toggleTaskInList(prev, id));
  const deleteTask = (id) =>
    mutate((prev) => deleteTaskFromList(prev, id));
  const editTask = (id, text) =>
    mutate((prev) => updateTaskTextInList(prev, id, text));
  const markAllComplete = () =>
    mutate((prev) => setAllCompleted(prev, true));
  const markAllActive = () =>
    mutate((prev) => setAllCompleted(prev, false));
  const clearCompleted = () =>
    mutate((prev) => clearCompletedInList(prev));

  return {
    tasks,
    storageError,
    addTask,
    toggleTask,
    deleteTask,
    editTask,
    markAllComplete,
    markAllActive,
    clearCompleted,
  };
}
