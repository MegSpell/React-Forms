import React, { useState } from 'react';
import { v4 as uuid } from 'uuid';
import NewTodoForm from './NewTodoForm';
import Todo from './Todo';

/**
 * TodoList
 * - Single source of truth for all todos
 * - Passes small, specific callbacks to each Todo row
 *
 * State shape: [{ id, task, completed }]
 */
function TodoList() {
  const [todos, setTodos] = useState([]);

  /** addTodo: append a new todo; ignore empty/whitespace entries */
  function addTodo({ task }) {
    const t = String(task).trim();
    if (!t) return;

    const newTodo = { id: uuid(), task: t, completed: false };
    setTodos(curr => [...curr, newTodo]);
  }

  /** removeTodo: drop a todo by id */
  function removeTodo(id) {
    setTodos(curr => curr.filter(t => t.id !== id));
  }

  /** updateTodo: change just the task text of a todo */
  function updateTodo(id, newTask) {
    const trimmed = String(newTask).trim();
    if (!trimmed) return;

    setTodos(curr =>
      curr.map(t => (t.id === id ? { ...t, task: trimmed } : t))
    );
  }

  /** toggleTodo: flip completed <-> not completed  */
  function toggleTodo(id) {
    setTodos(curr =>
      curr.map(t => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  }

  return (
    <section>
      {/* Child form only needs the add callback */}
      <NewTodoForm addTodo={addTodo} />

      {/* List of todos (ul/li for accessibility) */}
      <ul aria-label="todos">
        {todos.map(t => (
          <Todo
            key={t.id}
            todo={t}
            onRemove={() => removeTodo(t.id)}
            onUpdate={(newTask) => updateTodo(t.id, newTask)}
            onToggle={() => toggleTodo(t.id)}
          />
        ))}
      </ul>
    </section>
  );
}

export default TodoList;
