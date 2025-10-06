import React, { useState } from 'react';

/**
 * NewTodoForm
 * - Controlled input for the next task
 * - On submit: call addTodo and clear the input
 */
const INITIAL = { task: '' };

function NewTodoForm({ addTodo }) {
  const [formData, setFormData] = useState(INITIAL);

  /** handleChange: keep React state in sync with the input */
  function handleChange(evt) {
    const { name, value } = evt.target;
    setFormData(f => ({ ...f, [name]: value }));
  }

  /** handleSubmit: hand data up + clear */
  function handleSubmit(evt) {
    evt.preventDefault();
    addTodo(formData);
    setFormData(INITIAL);
  }

  return (
    <form onSubmit={handleSubmit} aria-label="new-todo-form">
      <label htmlFor="task">Task:</label>
      <input
        id="task"
        name="task"
        value={formData.task}
        onChange={handleChange}
        placeholder="e.g. Walk dogs"
      />
      <button>Add Todo</button>
    </form>
  );
}

export default NewTodoForm;
