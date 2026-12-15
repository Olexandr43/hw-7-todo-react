// Автоматичні тести чистої логіки задач (src/utils/todo.js) на вбудованому
// тест-раннері Node (node:test) — без додаткових залежностей.
// Запуск: npm test

import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import {
  FILTERS,
  addTask,
  clearCompleted,
  createTask,
  deleteTask,
  filterTasks,
  getStats,
  setAllCompleted,
  toggleTask,
  updateTaskText,
} from '../src/utils/todo.js';

const sampleTasks = () => [
  { ...createTask('Купити молоко', '1'), completed: false },
  { ...createTask('Виконати лабораторну', '2'), completed: true },
  { ...createTask('Пробіжка', '3'), completed: false },
];

describe('додавання задач', () => {
  test('додає задачу в кінець списку як активну', () => {
    const tasks = addTask([], '  Нова задача  ');
    assert.equal(tasks.length, 1);
    assert.equal(tasks[0].text, 'Нова задача');
    assert.equal(tasks[0].completed, false);
    assert.ok(tasks[0].id);
  });

  test('не додає порожній або пробільний текст', () => {
    assert.deepEqual(addTask([], '   '), []);
    assert.deepEqual(addTask([], ''), []);
  });

  test('не змінює вихідний масив (іммутабельність)', () => {
    const before = sampleTasks();
    const after = addTask(before, 'Ще одна');
    assert.equal(before.length, 3);
    assert.equal(after.length, 4);
  });
});

describe('зміна статусу', () => {
  test('toggle перемикає completed туди-сюди', () => {
    let tasks = sampleTasks();
    tasks = toggleTask(tasks, '1');
    assert.equal(tasks[0].completed, true);
    tasks = toggleTask(tasks, '1');
    assert.equal(tasks[0].completed, false);
  });

  test('toggle невідомого id нічого не змінює', () => {
    const tasks = toggleTask(sampleTasks(), 'немає-такого');
    assert.equal(getStats(tasks).total, 3);
  });
});

describe('видалення та редагування', () => {
  test('видаляє задачу за id', () => {
    const tasks = deleteTask(sampleTasks(), '2');
    assert.deepEqual(
      tasks.map((t) => t.id),
      ['1', '3'],
    );
  });

  test('редагує текст задачі та обрізає пробіли', () => {
    const tasks = updateTaskText(sampleTasks(), '1', '  Купити хліб ');
    assert.equal(tasks[0].text, 'Купити хліб');
  });

  test('не дозволяє зберегти порожній текст', () => {
    const tasks = updateTaskText(sampleTasks(), '1', '   ');
    assert.equal(tasks[0].text, 'Купити молоко');
  });
});

describe('фільтрація та статистика', () => {
  test('фільтр all повертає всі задачі', () => {
    assert.equal(filterTasks(sampleTasks(), FILTERS.ALL).length, 3);
  });

  test('фільтр active повертає лише активні', () => {
    const tasks = filterTasks(sampleTasks(), FILTERS.ACTIVE);
    assert.deepEqual(
      tasks.map((t) => t.id),
      ['1', '3'],
    );
  });

  test('фільтр completed повертає лише виконані', () => {
    const tasks = filterTasks(sampleTasks(), FILTERS.COMPLETED);
    assert.deepEqual(
      tasks.map((t) => t.id),
      ['2'],
    );
  });

  test(' статистика рахує активні / виконані / усього', () => {
    assert.deepEqual(getStats(sampleTasks()), {
      active: 2,
      completed: 1,
      total: 3,
    });
    assert.deepEqual(getStats([]), { active: 0, completed: 0, total: 0 });
  });
});

describe('масові дії', () => {
  test('позначає всі задачі виконаними / активними', () => {
    assert.equal(
      getStats(setAllCompleted(sampleTasks(), true)).completed,
      3,
    );
    assert.equal(
      getStats(setAllCompleted(sampleTasks(), false)).active,
      3,
    );
  });

  test('очищає лише виконані задачі', () => {
    const tasks = clearCompleted(sampleTasks());
    assert.deepEqual(
      tasks.map((t) => t.id),
      ['1', '3'],
    );
  });
});
