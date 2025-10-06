import React from 'react';
import TodoList from './TodoList';

/**
 * App (ToDos)
 * - Thin wrapper that renders TodoList, which holds state and behavior.
 */
function App() {
  return (
    <main>
      <h1>ToDo App</h1>
      <TodoList />
    </main>
  );
}

export default App;
