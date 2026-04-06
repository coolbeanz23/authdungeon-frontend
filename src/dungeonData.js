// Coordinates for drawing in the visual map
export const roomCoords = {
  start: { x: 100, y: 300 },
  A: { x: 200, y: 100 },
  B: { x: 200, y: 250 },
  C: { x: 200, y: 400 },
  D: { x: 350, y: 50 },
  E: { x: 350, y: 150 },
  F: { x: 350, y: 250 },
  G: { x: 350, y: 350 },
  H: { x: 350, y: 450 },
  I: { x: 500, y: 150 },
  J: { x: 500, y: 250 },
  K: { x: 500, y: 350 },
  boss: { x: 650, y: 250 }
};

// Connections between rooms
export const connections = [
  ["start", "A"],
  ["start", "B"],
  ["start", "C"],
  ["A", "D"],
  ["A", "E"],
  ["B", "E"],
  ["B", "F"],
  ["C", "F"],
  ["C", "G"],
  ["D", "I"],
  ["E", "I"],
  ["F", "J"],
  ["G", "J"],
  ["G", "K"],
  ["H", "K"],
  ["J", "boss"],
  ["K", "boss"]
];

// Room types for AI reasoning
export const roomTypes = {
  start: "empty",
  A: "trap",
  B: "loot",
  C: "empty",
  D: "empty",
  E: "trap",
  F: "loot",
  G: "trap",
  H: "loot",
  I: "trap",
  J: "empty",
  K: "loot",
  boss: "boss"
};