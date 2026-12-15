import { useRef, useState } from 'react';

// Один рядок задачі: чекбокс статусу, текст, кнопка видалення.
// Редагування за подвійним кліком або клавішею Enter на тексті задачі
// (як в HTML-версії); Enter — зберегти, Esc — скасувати, втрата фокусу — зберегти.
export default function TaskItem({ task, onToggle, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(task.text);
  // Прапорець скасування: інакше після Esc спрацював би ще й onBlur і зберіг би правку.
  const cancelledRef = useRef(false);

  const startEditing = () => {
    cancelledRef.current = false;
    setDraft(task.text);
    setIsEditing(true);
  };

  const saveEditing = () => {
    if (cancelledRef.current) {
      cancelledRef.current = false;
      setIsEditing(false);
      return;
    }
    if (draft.trim()) {
      onEdit(task.id, draft);
    }
    setIsEditing(false);
  };

  const cancelEditing = () => {
    cancelledRef.current = true;
    setDraft(task.text);
    setIsEditing(false);
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      saveEditing();
    } else if (event.key === 'Escape') {
      event.preventDefault();
      cancelEditing();
    }
  };

  return (
    <li className={`task${task.completed ? ' task--completed' : ''}`}>
      <input
        type="checkbox"
        className="task__checkbox"
        checked={task.completed}
        onChange={() => onToggle(task.id)}
        aria-label={`Позначити «${task.text}» як ${
          task.completed ? 'активну' : 'виконану'
        }`}
      />

      {isEditing ? (
        <input
          type="text"
          className="task__text task__text--editing"
          value={draft}
          autoFocus
          onFocus={(event) => event.target.select()}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={saveEditing}
          aria-label="Редагувати текст задачі"
        />
      ) : (
        <span
          className="task__text"
          title="Подвійний клік — редагувати"
          role="button"
          tabIndex={0}
          onDoubleClick={startEditing}
          onKeyDown={(event) => {
            if (event.key === 'Enter') {
              event.preventDefault();
              startEditing();
            }
          }}
        >
          {task.text}
        </span>
      )}

      <button
        type="button"
        className="task__delete"
        onClick={() => onDelete(task.id)}
        aria-label={`Видалити «${task.text}»`}
      >
        Видалити
      </button>
    </li>
  );
}
