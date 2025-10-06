import React, { useState } from 'react';
import { v4 as uuid } from 'uuid';
import NewBoxForm from './NewBoxForm';
import Box from './Box';

/**
 * Design decision:
 * We clamp sizes here in the parent so the single source of truth (state)
 * always holds safe, normalized values. That keeps the UI consistent and
 * prevents layout issues before they can happen.
 */
const MAX_W = 320; // maximum allowed width (px)
const MAX_H = 200; // maximum allowed height (px)
const MIN_W = 40;  // minimum allowed width (px)
const MIN_H = 40;  // minimum allowed height (px)

function clamp(n, min, max) {
  const num = Number(n);
  if (Number.isNaN(num)) return min;
  return Math.max(min, Math.min(max, num));
}

/**
 * BoxList
 * - Holds array of boxes in state
 * - Provides callbacks to add/remove
 * - Renders NewBoxForm + list of Box components
 *
 * State shape: [{ id, width, height, backgroundColor }]
 */
function BoxList() {
  const [boxes, setBoxes] = useState([]);

  /**
   * addBox: accept raw form data, normalize + clamp, then store in state.
   * We store width/height as strings so the snapshot output stays stable and
   * matches the course’s conventions, but they originated as numbers.
   */
  function addBox({ width, height, backgroundColor }) {
    const w = clamp(width, MIN_W, MAX_W);
    const h = clamp(height, MIN_H, MAX_H);

    const newBox = {
      id: uuid(),                               // unique id for keys and removal
      width: String(w),
      height: String(h),
      backgroundColor: String(backgroundColor).trim() || '#000000'
    };

    // Functional setState avoids stale state issues
    setBoxes(curr => [...curr, newBox]);
  }

  /** removeBox: drop a specific box by id */
  function removeBox(id) {
    setBoxes(curr => curr.filter(b => b.id !== id));
  }

  return (
    <section>
      {/* Pass configuration down so inputs can show min/max UI hints */}
      <NewBoxForm
        addBox={addBox}
        maxW={MAX_W}
        maxH={MAX_H}
        minW={MIN_W}
        minH={MIN_H}
      />

      {/* Present the current boxes */}
      <div aria-label="boxes" className="boxes">
        {boxes.map(b => (
          <Box
            key={b.id}
            box={b}
            onRemove={() => removeBox(b.id)}   // bind id in a closure for this row
          />
        ))}
      </div>
    </section>
  );
}

export default BoxList;
