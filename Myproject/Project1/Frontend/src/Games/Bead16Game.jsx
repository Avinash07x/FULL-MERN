import React, { useState } from "react";

const initialPositions = {
  red: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15],
  blue: [32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47],
};

const totalPoints = 48; // 48 positions (you can map board visually)

const Bead16Game = () => {
  const [selected, setSelected] = useState(null);
  const [turn, setTurn] = useState("red");
  const [positions, setPositions] = useState(initialPositions);

  const isOccupied = (index) =>
    positions.red.includes(index) || positions.blue.includes(index);

  const handleClick = (index) => {
    // Select a piece
    if (selected === null) {
      if (positions[turn].includes(index)) {
        setSelected(index);
      }
      return;
    }

    // Move to empty spot
    if (!isOccupied(index)) {
      const newPositions = { ...positions };
      const idx = newPositions[turn].indexOf(selected);
      newPositions[turn][idx] = index;
      setPositions(newPositions);
      setTurn(turn === "red" ? "blue" : "red");
      setSelected(null);
    } else {
      // Deselect or reselect
      if (positions[turn].includes(index)) {
        setSelected(index);
      }
    }
  };

  return (
    <div className="min-h-screen bg-yellow-100 flex flex-col items-center justify-center p-6">
      <h1 className="text-3xl font-bold text-gray-800 mb-4">Bead 16 (Sholo Guti)</h1>
      <div className="grid grid-cols-8 gap-1">
        {[...Array(totalPoints)].map((_, i) => {
          const isRed = positions.red.includes(i);
          const isBlue = positions.blue.includes(i);
          const isSelected = selected === i;

          return (
            <div
              key={i}
              onClick={() => handleClick(i)}
              className={`w-10 h-10 rounded-full border flex items-center justify-center cursor-pointer
                ${isRed ? "bg-red-500" : isBlue ? "bg-blue-600" : "bg-white"}
                ${isSelected ? "ring-4 ring-yellow-400" : ""}
              `}
            >
              {/* Index for dev debugging */}
              <span className="text-xs text-gray-500">{i}</span>
            </div>
          );
        })}
      </div>

      <div className="mt-4 text-xl">
        Turn: <span className={turn === "red" ? "text-red-600" : "text-blue-600"}>{turn.toUpperCase()}</span>
      </div>

      <button
        onClick={() => {
          setPositions(initialPositions);
          setTurn("red");
          setSelected(null);
        }}
        className="mt-6 bg-gray-800 text-white px-6 py-2 rounded"
      >
        Restart
      </button>
    </div>
  );
};

export default Bead16Game;
