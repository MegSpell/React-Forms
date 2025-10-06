import React from 'react';
import { render, screen, fireEvent, within } from '@testing-library/react';
import TodoList from '../TodoList';

/**
 * Toggle behavior test:
 * - Click "Done" adds the 'completed' class (CSS handles strikethrough)
 * - Click "Undo" removes it
 *
 * We assert on the <li> className because that's the source of styling change.
 */
it('toggles a todo between completed and active', () => {
  render(<TodoList />);

  // Add one item to work with
  fireEvent.change(screen.getByLabelText(/task/i), { target: { value: 'Feed cats' } });
  fireEvent.click(screen.getByRole('button', { name: /add todo/i }));

  const text = screen.getByText('Feed cats');
  const item = text.closest('li');
  const itemUtils = within(item);

  // Initially not completed
  expect(item).not.toHaveClass('completed');

  // Mark as done → class should appear
  fireEvent.click(itemUtils.getByRole('button', { name: /done/i }));
  expect(item).toHaveClass('completed');

  // Undo → class should be removed
  fireEvent.click(itemUtils.getByRole('button', { name: /undo/i }));
  expect(item).not.toHaveClass('completed');
});
