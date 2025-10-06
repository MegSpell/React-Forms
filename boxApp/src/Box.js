import React from 'react';

/**
 * Box
 * - Pure presentational: gets size/color via props and renders a colored div
 * - Includes an inline "X" button for removal
 *
 * Props:
 * - box: { id, width, height, backgroundColor }
 * - onRemove: () => void
 */
function Box({ box, onRemove }) {
  const style = {
    // Keep sizes exact; CSS ensures the card layout looks nice
    width: `${box.width}px`,
    height: `${box.height}px`,
    backgroundColor: box.backgroundColor || '#000'
  };

  return (
    <div className="BoxWrap">
      {/* Title helps tests or dev tools identify size/color quickly */}
      <div
        className="Box"
        style={style}
        title={`${box.width}x${box.height}-${box.backgroundColor}`}
      />
      <button aria-label={`remove-${box.id}`} onClick={onRemove}>
        X
      </button>
    </div>
  );
}

export default Box;
