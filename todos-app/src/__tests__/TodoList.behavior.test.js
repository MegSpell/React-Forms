import React from 'react';
import { render, screen, fireEvent, within } from '@testing-library/react';
import TodoList from '../TodoList';

/**
 * Integration flow:
 * 1) Add → the new text appears in the list
 * 2) Edit → switch into inline edit form, change text, save
 * 3) Remove → the item disappears
 *
 * We use `within(item)` to scope queries to a single <li>,
 * which avoids conflicts with the add form's textbox.
 */
it('can add, edit, and remove a todo (no async/await)', () => {
  render(<TodoList />);

  // --- Add ---
  const taskInput = screen.getByLabelText(/task/i);
  fireEvent.change(taskInput, { target: { value: 'Walk dogs' } });
  fireEvent.click(screen.getByRole('button', { name: /add todo/i }));

  // Confirm it rendered
  const text = screen.getByText('Walk dogs');
  expect(text).toBeInTheDocument();

  // Work within this item's <li> to avoid clashing with the add form input
  const item = text.closest('li');
  const itemUtils = within(item);

  // --- Edit ---
  // Buttons have aria-labels like "edit-<id>" and "remove-<id>"
  fireEvent.click(itemUtils.getByRole('button', { name: /edit-/i }));

  // The edit form has a single textbox inside this <li>
  const editInput = itemUtils.getByRole('textbox');
  fireEvent.change(editInput, { target: { value: 'Walk all the dogs' } });
  fireEvent.click(itemUtils.getByRole('button', { name: /save/i }));

  // Confirm updated text
  expect(screen.getByText('Walk all the dogs')).toBeInTheDocument();

  // --- Remove ---
  fireEvent.click(itemUtils.getByRole('button', { name: /remove-/i }));
  expect(screen.queryByText('Walk all the dogs')).toBeNull();
});
