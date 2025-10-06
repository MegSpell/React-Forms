import React from 'react';
import { render } from '@testing-library/react';
import NewBoxForm from '../NewBoxForm';

/**
 * For form components, we pass a no-op handler for required props.
 * Smoke + snapshot are still valuable to ensure stable structure.
 */
it('renders without crashing', () => {
  render(<NewBoxForm addBox={() => {}} />);
});

it('matches snapshot', () => {
  const { asFragment } = render(<NewBoxForm addBox={() => {}} />);
  expect(asFragment()).toMatchSnapshot();
});
