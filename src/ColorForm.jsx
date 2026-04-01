import React, { useState } from "react";

function ColorForm() {
  const [color, setColor] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (!color) setError("Please select a color");
    else setError("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Favorite Color</h2>

      <select value={color} onChange={(e) => setColor(e.target.value)}>
        <option value="">Select a color</option>
        <option value="red">Red</option>
        <option value="blue">Blue</option>
        <option value="green">Green</option>
      </select>

      {error && <p>{error}</p>}

      <button type="submit" disabled={!color}>
        Submit
      </button>
    </form>
  );
}

export default ColorForm;