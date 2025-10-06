import React from 'react';
import { render } from '@testing-library/react';
import App from '../App';

/**
 * Smoke test: does the component render without throwing?
 * This catches obvious import/JSX errors quickly.
 */
it('renders without crashing', () => {
  render(<App />);
});

/**
 * Snapshot: capture the rendered DOM tree.
 * This helps detect accidental structural changes.
 * (Styling changes don't affect snapshots.)
 */
it('matches snapshot', () => {
  const { asFragment } = render(<App />);
  expect(asFragment()).toMatchSnapshot();
});
