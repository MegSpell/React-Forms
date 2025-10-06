import React, { useState } from 'react';

/**
 * We keep initial values in a constant so we can reset the form easily.
 * The color defaults to a friendly coral.
 */
const INITIAL = { width: '', height: '', backgroundColor: '#ff7f50' };

/**
 * NewBoxForm
 * - Controlled inputs: React is the source of truth for the form values.
 * - On submit, we call the parent's addBox() and then clear the form.
 *
 * Props:
 * - addBox(formData)
 * - minW, maxW, minH, maxH: nudge users via <input type="number" min/max>
 */
function NewBoxForm({ addBox, maxW = 320, maxH = 200, minW = 40, minH = 40 }) {
  const [formData, setFormData] = useState(INITIAL);

  /** handleChange: generic updater for all inputs (name/value pattern) */
  function handleChange(evt) {
    const { name, value } = evt.target;
    setFormData(f => ({ ...f, [name]: value }));
  }

  /** handleSubmit: prevent page reload, send data up, reset inputs */
  function handleSubmit(evt) {
    evt.preventDefault();
    addBox(formData);
    setFormData(INITIAL);
  }

  return (
    <form onSubmit={handleSubmit} aria-label="new-box-form">
      <label htmlFor="width">Width (px):</label>
      <input
        id="width"
        name="width"
        type="number"
        min={minW}
        max={maxW}
        value={formData.width}
        onChange={handleChange}
        placeholder={`min ${minW} — max ${maxW}`}
      />

      <label htmlFor="height">Height (px):</label>
      <input
        id="height"
        name="height"
        type="number"
        min={minH}
        max={maxH}
        value={formData.height}
        onChange={handleChange}
        placeholder={`min ${minH} — max ${maxH}`}
      />

      <label htmlFor="backgroundColor">Color:</label>
      <input
        id="backgroundColor"
        name="backgroundColor"
        value={formData.backgroundColor}
        onChange={handleChange}
        placeholder="#ff7f50 or coral"
      />

      {/* Buttons inside forms default to type="submit" unless specified otherwise */}
      <button>Add Box</button>
    </form>
  );
}

export default NewBoxForm;
