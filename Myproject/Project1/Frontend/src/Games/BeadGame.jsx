import React, { useState } from 'react';

const nodes = Array.from({ length: 25 }, (_, i) => i);

// Define connected lines between nodes (edges of the graph)
const connections = {
  0: [1, 5, 6], 1: [0, 2, 6], 2: [1, 3, 6, 7, 8], 3: [2, 4, 8], 4: [3, 9, 8],
  5: [0, 6, 10], 6: [0, 1, 2, 5, 7, 10, 11], 7: [2, 6, 8, 11, 12], 8: [2, 3, 4, 7, 9, 12, 13], 9: [4, 8, 14],
  10: [5, 6, 11, 15], 11: [6, 7, 10, 12, 15, 16], 12: [7, 8, 11, 13, 16, 17], 13: [8, 9, 12, 14, 17, 18], 14: [9, 13, 19],
  15: [10, 11, 16, 20], 16: [11, 12, 15, 17, 20, 21], 17: [12, 13, 16, 18, 21, 22], 18: [13, 14, 17, 19, 22, 23], 19: [14, 18, 24],
  20: [15, 16, 21], 21: [16, 17, 20, 22], 22: [17, 18, 21, 23], 23: [18, 19, 22, 24], 24: [19, 23],
};

// Initial positions
const initialState = () => {
  const state = {};
  nodes.forEach((n) => {
    if ([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].includes(n)) state[n] = '🔴';
    else if ([14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24].includes(n)) state[n] = '🔵';
    else state[n] = null;
  });
  return state;
};

export default function BeadGame() {
  const [board, setBoard] = useState(initialState);
  const [turn, setTurn] = useState('🔴');
  const [selected, setSelected] = useState(null);

  const handleClick = (index) => {
    if (selected === null) {
      // Select your piece
      if (board[index] === turn) {
        setSelected(index);
      }
    } else {
      // Attempt move
      if (board[index] === null && connections[selected]?.includes(index)) {
        const newBoard = { ...board };
        newBoard[index] = turn;
        newBoard[selected] = null;
        setBoard(newBoard);
        setSelected(null);
        setTurn(turn === '🔴' ? '🔵' : '🔴');
      } else if (board[index] === turn) {
        // Reselect own piece
        setSelected(index);
      } else {
        // Invalid move
        setSelected(null);
      }
    }
  };

  return (
    <div className="min-h-screen bg-yellow-100 flex flex-col items-center justify-center p-6">
      <h1 className="text-3xl font-bold text-gray-800 mb-4">Bead 16 Game (5x5)</h1>

      <div className="grid grid-cols-5 gap-2">
        {nodes.map((i) => (
          <div
            key={i}
            onClick={() => handleClick(i)}
            className={`w-14 h-14 rounded-full flex items-center justify-center cursor-pointer text-2xl font-bold
              ${board[i] ? '' : 'bg-white border border-gray-400'}
              ${board[i] === '🔴' ? 'bg-red-500 text-white' : ''}
              ${board[i] === '🔵' ? 'bg-blue-500 text-white' : ''}
              ${selected === i ? 'ring-4 ring-yellow-400' : ''}
            `}
          >
            {board[i]}
          </div>
        ))}
      </div>

      <div className="mt-4 text-xl">
        Turn: <span className={turn === '🔴' ? 'text-red-600' : 'text-blue-600'}>{turn}</span>
      </div>

      <button
        className="mt-6 bg-gray-800 text-white px-6 py-2 rounded"
        onClick={() => {
          setBoard(initialState());
          setTurn('🔴');
          setSelected(null);
        }}
      >
        Restart
      </button>
    </div>
  );
}
