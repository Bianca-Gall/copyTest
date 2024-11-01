import React, { useState } from "react";
import "./styles.css"; // Salve o CSS em um arquivo separado para manter o estilo

const FloatingLabelInput: React.FC = () => {
  const [value, setValue] = useState("");

  return (
    <div className="container">
      <input
        type="text"
        className="input"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        required
      />
      <label className={`label ${value ? "filled" : ""}`}>Your Label</label>
    </div>
  );
};

export default FloatingLabelInput;
