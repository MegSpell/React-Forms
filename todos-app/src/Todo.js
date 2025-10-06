import React, { useState } from 'react';

/**
 * Todo
 * - Renders one todo row
 * - Manages "editing" UI locally (so the list doesn't re-render everything)
 *
 * Props:
 *  - todo: { id, task, completed }
 *  - onRemove(): parent will remove this item
 *  - onUpdate(newTask): parent updates task text
 *  - onToggle(): parent toggles completed flag
 */
function Todo({ todo, onRemove, onUpdate, onToggle }) {
  // Local UI state (is the row in "editing" mode?)
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(todo.task);

  /** Start editing: preload current task text */
  function startEdit() {
    setDraft(todo.task);
    setIsEditing(true);
  }

  /** Cancel: abandon changes and exit edit mode */
  function cancelEdit() {
    setIsEditing(false);
    setDraft(todo.task);
  }

  /** Save: validate, notify parent, and exit edit mode */
  function saveEdit(evt) {
    evt.preventDefault();
    const trimmed = draft.trim();
    if (!trimmed) return;        // don't save blank task
    onUpdate(trimmed);
    setIsEditing(false);
  }

  return (
    <li className={`TodoItem ${todo.completed ? 'completed' : ''}`}>
      {!isEditing ? (
        <>
          {/* Task text; strikethrough applied via CSS when .completed */}
          <div className="TodoTask" title={todo.task}>
            {todo.task}
          </div>

          {/* Action buttons grouped; each calls the parent handler */}
          <div className="TodoActions">
            <button className="toggle-btn" onClick={onToggle}>
              {todo.completed ? 'Undo' : 'Done'}
            </button>

            <button
              className="edit-btn"
              onClick={startEdit}
              aria-label={`edit-${todo.id}`}
            >
              Edit
            </button>

            <button
              className="delete-btn"
              onClick={onRemove}
              aria-label={`remove-${todo.id}`}
            >
              X
            </button>
          </div>
        </>
      ) : (
        // Inline edit form shown when isEditing = true
        <form
          onSubmit={saveEdit}
          className="TodoEditForm"
          aria-label={`edit-form-${todo.id}`}
        >
          <label htmlFor={`edit-${todo.id}`} className="sr-only">
            Edit task
          </label>
          <input
            id={`edit-${todo.id}`}
            value={draft}
            onChange={e => setDraft(e.target.value)}
          />
          <button type="submit">Save</button>
          <button type="button" onClick={cancelEdit}>
            Cancel
          </button>
        </form>
      )}
    </li>
  );
}

export default Todo;
