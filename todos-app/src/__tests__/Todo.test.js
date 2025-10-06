import React from 'react';
import { render } from '@testing-library/react';
import Todo from '../Todo';

/**
 * NOTE: If you later change the markup (like adding buttons),
 * update the snapshot with `u` when the change is intentional.
 */
const t = { id: 't1', task: 'Walk dogs', completed: false };

it('renders without crashing', () => {
  render(<Todo todo={t} onRemove={() => {}} onUpdate={() => {}} onToggle={() => {}} />);
});

it('matches snapshot', () => {
  const { asFragment } = render(<Todo todo={t} onRemove={() => {}} onUpdate={() => {}} onToggle={() => {}} />);
  expect(asFragment()).toMatchSnapshot();
});
