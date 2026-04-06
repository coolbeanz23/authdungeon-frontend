import React, { useState } from "react";
import axios from "axios";

function Dungeon() {
  const [player, setPlayer] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [exits, setExits] = useState([]);
    <button onClick={() => alert("Auth0 login placeholder")}>
     Login with Auth0
    </button>
  const startDungeon = async () => {
    if (!player) return alert("Enter player name!");
    const res = await axios.post("http://localhost:8080/dungeon/start", null, {
      params: { player },
    });
    setLocation(res.data.location);
    setDescription(res.data.description);
    setExits(res.data.exits);
  };

  const move = async (dir) => {
    const res = await axios.post("http://localhost:8080/dungeon/move", null, {
      params: { player, direction: dir },
    });
    if (res.data.error) return alert(res.data.error);
    setLocation(res.data.location);
    setDescription(res.data.description);
    setExits(res.data.exits);
  };

  return (
    <div>
      <h1>AuthDungeon</h1>
      {!location && (
        <div>
          <input
            placeholder="Enter player name"
            value={player}
            onChange={(e) => setPlayer(e.target.value)}
          />
          <button onClick={startDungeon}>Start Dungeon</button>
        </div>
      )}
      {location && (
        <div>
          <h2>Location: {location}</h2>
          <p>{description}</p>
          <div>
            {exits.map((exit) => (
              <button key={exit} onClick={() => move(exit)}>
                Go {exit}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default Dungeon;