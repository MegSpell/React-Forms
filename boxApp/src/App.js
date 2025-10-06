import React from 'react';
import BoxList from './BoxList';

/**
 * App (Color Box Maker)
 *
 * App is intentionally "thin": it renders the BoxList, which contains all logic.
 * Keeping App simple mirrors "smart parent / dumb child" patterns in larger apps.
 */
function App() {
  return (
    <main>
      <h1>Color Box Maker</h1>
      {/* BoxList holds the state and the form for adding boxes */}
      <BoxList />
    </main>
  );
}

export default App;
