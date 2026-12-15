import { useState } from 'react';

// Форма додавання задачі. Текст поля — локальний стан компонента (useState),
// текст валідується тут (порожній рядок не додаємо), далі викликається onAdd.
export default function TaskForm({ onAdd }) {
  const [text, setText] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!text.trim()) {
      setError('Будь ласка, введіть текст задачі.');
      return;
    }

    onAdd(text);
    setText('');
    setError('');
  };

  return (
    <section className="todo-app__input-section" aria-label="Додавання нової задачі">
      <form className="input-group" onSubmit={handleSubmit} noValidate>
        <input
          type="text"
          className="input-group__input"
          value={text}
          onChange={(event) => {
            setText(event.target.value);
            if (error) setError('');
          }}
          placeholder="Що потрібно зробити?"
          aria-label="Текст нової задачі"
          autoComplete="off"
        />
        <button
          type="submit"
          className="input-group__button"
          aria-label="Додати задачу"
        >
          Додати
        </button>
      </form>

      {error && (
        <div className="todo-app__error todo-app__error--visible" role="alert">
          {error}
        </div>
      )}
    </section>
  );
}
