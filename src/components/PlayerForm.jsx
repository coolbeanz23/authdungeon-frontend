import React, { useState } from "react";

export default function PlayerForm({ onStart }) {
  const [name, setName] = useState("");

  return (
    <div>
      <input
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button onClick={() => onStart(name)}>Start Dungeon</button>
    </div>
  );
}