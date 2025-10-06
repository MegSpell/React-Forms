import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import BoxList from '../BoxList';

/**
 * Integration test: user can add a box via the form,
 * see it appear with the right styles, then remove it.
 *
 * We stick to `fireEvent` (sync) to match course conventions,
 * and we scope queries to specific elements to avoid ambiguity.
 */
it('can add and remove a box (no async/await)', () => {
  const { container } = render(<BoxList />);

  // --- Add ---
  fireEvent.change(screen.getByLabelText(/width/i),  { target: { value: '120' } });
  fireEvent.change(screen.getByLabelText(/height/i), { target: { value: '80' } });
  fireEvent.change(screen.getByLabelText(/color/i),  { target: { value: 'teal' } });
  fireEvent.click(screen.getByRole('button', { name: /add box/i }));

  // The Box component sets title="120x80-teal" → easy, unique handle
  const box = screen.getByTitle('120x80-teal');
  expect(box).toBeInTheDocument();

  // --- Remove ---
  // The remove button is rendered inside the same card (.BoxWrap), so we can find it there.
  const wrapper = box.closest('.BoxWrap');
  const removeBtn = wrapper.querySelector('button');
  fireEvent.click(removeBtn);

  // After removal, that titled element should be gone.
  expect(screen.queryByTitle('120x80-teal')).toBeNull();

  // Also ensure no .Box elements remain (defensive check)
  expect(container.querySelectorAll('.Box').length).toBe(0);
});
