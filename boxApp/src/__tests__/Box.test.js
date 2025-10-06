import React from 'react';
import { render } from '@testing-library/react';
import Box from '../Box';

const demo = { id: 'test', width: '100', height: '80', backgroundColor: 'coral' };

it('renders without crashing', () => {
  render(<Box box={demo} onRemove={() => {}} />);
});

it('matches snapshot', () => {
  const { asFragment } = render(<Box box={demo} onRemove={() => {}} />);
  expect(asFragment()).toMatchSnapshot();
});
