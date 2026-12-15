import { useMemo, useState } from 'react';
import BulkActions from './components/BulkActions.jsx';
import FilterBar from './components/FilterBar.jsx';
import Header from './components/Header.jsx';
import Stats from './components/Stats.jsx';
import TaskForm from './components/TaskForm.jsx';
import TaskList from './components/TaskList.jsx';
import { useTasks } from './hooks/useTasks.js';
import { FILTERS, filterTasks, getStats } from './utils/todo.js';
import './App.css';

// Кореневий компонент: тримає стан застосунку в React
// (список задач — у хуці useTasks, поточний фільтр — тут через useState)
// і передає дані та обробники вниз дочірнім компонентам через props.
export default function App() {
  const {
    tasks,
    storageError,
    addTask,
    toggleTask,
    deleteTask,
    editTask,
    markAllComplete,
    markAllActive,
    clearCompleted,
  } = useTasks();

  const [filter, setFilter] = useState(FILTERS.ALL);

  // Похідні дані рахуємо від стану через useMemo, а не зберігаємо окремо,
  // щоб вони ніколи не розходилися зі списком задач.
  const filteredTasks = useMemo(
    () => filterTasks(tasks, filter),
    [tasks, filter],
  );
  const stats = useMemo(() => getStats(tasks), [tasks]);

  return (
    <main className="todo-app" role="main">
      <Header />
      <Stats stats={stats} />
      <TaskForm onAdd={addTask} />

      {storageError && (
        <div className="todo-app__error todo-app__error--visible" role="alert">
          {storageError}
        </div>
      )}

      <FilterBar filter={filter} onChange={setFilter} />
      <TaskList
        tasks={filteredTasks}
        filter={filter}
        onToggle={toggleTask}
        onDelete={deleteTask}
        onEdit={editTask}
      />
      <BulkActions
        stats={stats}
        onMarkAllComplete={markAllComplete}
        onMarkAllActive={markAllActive}
        onClearCompleted={clearCompleted}
      />
    </main>
  );
}
