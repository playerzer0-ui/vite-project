import { useState } from 'react';

function ColorPicker() {
    const [color, setColor] = useState("#000000"); // Default color is black

    const styles = {
        width: "250px",
        height: "250px",
        backgroundColor: color,
        border: "1px solid #ff0000ff",
    };

  return (
    <div className="color-picker">
        <h1>Color Picker</h1>
        <div style={styles}></div>
        <p>Select a color from the palette below:</p>
        <p>YOUR COLOR CODE IS: {color}</p>
      <input
        type="color"
        value={color}
        onChange={(e) => setColor(e.target.value)}
        aria-label="Color Picker"
      />
    </div>
  );
}

export default ColorPicker;