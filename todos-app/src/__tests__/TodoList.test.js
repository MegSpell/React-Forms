import React from 'react';
import { render } from '@testing-library/react';
import TodoList from '../TodoList';

/**
 * Snapshot covers:
 * - presence of the form
 * - empty list structure
 * - stable markup for initial view
 */
it('renders without crashing', () => {
  render(<TodoList />);
});

it('matches snapshot', () => {
  const { asFragment } = render(<TodoList />);
  expect(asFragment()).toMatchSnapshot();
});
