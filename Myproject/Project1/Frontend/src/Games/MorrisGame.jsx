import React, { useState } from "react";

const totalPositions = 24;

// Connections: map of index to connected indices (used in movement phase)
const connections = {
  0: [1, 9], 1: [0, 2, 4], 2: [1, 14],
  3: [4, 10], 4: [1, 3, 5, 7], 5: [4, 13],
  6: [7, 11], 7: [4, 6, 8], 8: [7, 12],
  9: [0, 10, 21], 10: [3, 9, 11, 18], 11: [6, 10, 15],
  12: [8, 13, 17], 13: [5, 12, 14, 20], 14: [2, 13, 23],
  15: [11, 16], 16: [15, 17, 19], 17: [12, 16],
  18: [10, 19], 19: [16, 18, 20, 22], 20: [13, 19],
  21: [9, 22], 22: [19, 21, 23], 23: [14, 22],
};

const MorrisGame = () => {
  const [board, setBoard] = useState(Array(24).fill(null));
  const [turn, setTurn] = useState("⚪");
  const [piecesPlaced, setPiecesPlaced] = useState({ "⚪": 0, "⚫": 0 });

  const handleClick = (index) => {
    if (board[index] !== null) return;
    if (piecesPlaced["⚪"] >= 9 && piecesPlaced["⚫"] >= 9) return; // All pieces placed

    const newBoard = [...board];
    newBoard[index] = turn;
    setBoard(newBoard);

    const newPieces = { ...piecesPlaced };
    newPieces[turn] += 1;
    setPiecesPlaced(newPieces);

    setTurn(turn === "⚪" ? "⚫" : "⚪");
  };

  return (
    <div className="min-h-screen bg-yellow-100 flex flex-col items-center justify-center p-4">
      <h1 className="text-3xl font-bold mb-4">Nine Men's Morris (Phase 1)</h1>
      <div className="grid grid-cols-8 gap-1">
        {[...Array(totalPositions)].map((_, i) => (
          <div
            key={i}
            onClick={() => handleClick(i)}
            className={`w-12 h-12 rounded-full border border-gray-400 flex items-center justify-center text-2xl cursor-pointer
              ${board[i] === "⚪" ? "bg-white text-black" : ""}
              ${board[i] === "⚫" ? "bg-black text-white" : ""}
            `}
          >
            {board[i]}
          </div>
        ))}
      </div>

      <div className="mt-4 text-lg">
        Turn: <span className={turn === "⚪" ? "text-gray-700" : "text-black"}>{turn}</span>
      </div>

      <div className="mt-2 text-sm text-gray-700">
        ⚪ Placed: {piecesPlaced["⚪"]} / 9 | ⚫ Placed: {piecesPlaced["⚫"]} / 9
      </div>

      <button
        onClick={() => {
          setBoard(Array(24).fill(null));
          setTurn("⚪");
          setPiecesPlaced({ "⚪": 0, "⚫": 0 });
        }}
        className="mt-6 bg-gray-800 text-white px-4 py-2 rounded"
      >
        Restart
      </button>
    </div>
  );
};

export default MorrisGame;
