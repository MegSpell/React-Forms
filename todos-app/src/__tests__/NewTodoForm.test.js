import React from 'react';
import { render } from '@testing-library/react';
import NewTodoForm from '../NewTodoForm';

it('renders without crashing', () => {
  render(<NewTodoForm addTodo={() => {}} />);
});

it('matches snapshot', () => {
  const { asFragment } = render(<NewTodoForm addTodo={() => {}} />);
  expect(asFragment()).toMatchSnapshot();
});
