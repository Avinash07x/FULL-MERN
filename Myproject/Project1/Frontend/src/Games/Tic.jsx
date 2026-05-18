import React, { useState, useEffect, useRef } from "react";

const Tic = () => {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isPlayerTurn, setIsPlayerTurn] = useState(true);
  const [winner, setWinner] = useState(null);
  const [mode, setMode] = useState("PvC");
  const [currentPlayer, setCurrentPlayer] = useState("X");

  const [playerWins, setPlayerWins] = useState(0);
  const [computerWins, setComputerWins] = useState(0);
  const [draws, setDraws] = useState(0);
  const [totalGames, setTotalGames] = useState(0);

  const gameOverRef = useRef(false); // Prevent double count

  useEffect(() => {
    const win = checkWinner(board);
    if (win && !gameOverRef.current) {
      gameOverRef.current = true;
      setWinner(win);

      if (mode === "PvC") {
        if (win === "X") setPlayerWins((p) => p + 1);
        else if (win === "O") setComputerWins((c) => c + 1);
        else setDraws((d) => d + 1);
      } else {
        if (win === "X") setPlayerWins((p) => p + 1);
        else if (win === "O") setComputerWins((c) => c + 1);
        else setDraws((d) => d + 1);
      }

      setTotalGames((t) => t + 1);

      setTimeout(() => {
        reset();
        gameOverRef.current = false;
      }, 1500);
    } else if (mode === "PvC" && !isPlayerTurn && !winner) {
      const timer = setTimeout(() => {
        computerMove();
      }, 600);
      return () => clearTimeout(timer);
    }
  }, [board, isPlayerTurn, mode, winner]);

  const handleClick = (index) => {
    if (board[index] || winner) return;

    const newBoard = [...board];
    newBoard[index] = currentPlayer;
    setBoard(newBoard);

    if (mode === "PvP") {
      setCurrentPlayer(currentPlayer === "X" ? "O" : "X");
    } else {
      setIsPlayerTurn(false);
    }
  };

  const computerMove = () => {
    const empty = board.map((v, i) => (v === null ? i : null)).filter((i) => i !== null);
    if (empty.length === 0) return;

    let move = findBestMove(board, "O");
    if (move === null) move = findBestMove(board, "X");
    if (move === null) move = empty[Math.floor(Math.random() * empty.length)];

    const newBoard = [...board];
    newBoard[move] = "O";
    setBoard(newBoard);
    setIsPlayerTurn(true);
  };

  const findBestMove = (b, player) => {
    const combos = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8],
      [0, 3, 6], [1, 4, 7], [2, 5, 8],
      [0, 4, 8], [2, 4, 6],
    ];
    for (let [a, b1, c] of combos) {
      const line = [b[a], b[b1], b[c]];
      const indices = [a, b1, c];
      if (line.filter((v) => v === player).length === 2 && line.includes(null)) {
        return indices[line.indexOf(null)];
      }
    }
    return null;
  };

  const checkWinner = (b) => {
    const combos = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8],
      [0, 3, 6], [1, 4, 7], [2, 5, 8],
      [0, 4, 8], [2, 4, 6],
    ];
    for (let [a, b1, c] of combos) {
      if (b[a] && b[a] === b[b1] && b[a] === b[c]) return b[a];
    }
    return b.every(Boolean) ? "Draw" : null;
  };

  const reset = () => {
    setBoard(Array(9).fill(null));
    setIsPlayerTurn(true);
    setWinner(null);
    setCurrentPlayer("X");
  };

  const resetStats = () => {
    setPlayerWins(0);
    setComputerWins(0);
    setDraws(0);
    setTotalGames(0);
  };

  const percent = (count) =>
    totalGames === 0 ? 0 : Math.round((count / totalGames) * 100);

  const getStatusMessage = () => {
    if (winner) {
      if (winner === "Draw") return "🤝 It's a Draw!";
      if (mode === "PvC") return winner === "X" ? "🎉 You Win!" : "🤖 Computer Wins!";
      return `🎉 Player ${winner} Wins!`;
    }
    if (mode === "PvP") return `Player ${currentPlayer}'s Turn`;
    return isPlayerTurn ? "Your Turn" : "Computer's Turn...";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-200 to-purple-300 flex flex-col items-center justify-center p-4">
      <h1 className="text-4xl sm:text-5xl font-bold text-indigo-800 mb-6 animate-bounce">
        🎮 Tic Tac Toe
      </h1>

      <div className="flex gap-3 mb-4">
        <button
          onClick={() => {
            setMode("PvC");
            reset();
            resetStats();
          }}
          className={`px-4 py-2 rounded-l-lg transition-all duration-300 ${
            mode === "PvC"
              ? "bg-indigo-700 text-white"
              : "bg-white text-indigo-700 border"
          } border border-indigo-700`}
        >
          You vs Computer
        </button>
        <button
          onClick={() => {
            setMode("PvP");
            reset();
            resetStats();
          }}
          className={`px-4 py-2 rounded-r-lg transition-all duration-300 ${
            mode === "PvP"
              ? "bg-indigo-700 text-white"
              : "bg-white text-indigo-700 border"
          } border border-indigo-700`}
        >
          Player vs Player
        </button>
      </div>

      <div className="mb-4 text-xl font-semibold text-indigo-800">
        {getStatusMessage()}
      </div>

      <div className="flex flex-col lg:flex-row items-center lg:items-start gap-8 mb-4">
        <div className="grid grid-cols-3 gap-2 border-4 border-indigo-700 p-2 rounded-lg shadow-lg bg-white">
          {board.map((val, i) => (
            <button
              key={i}
              onClick={() => handleClick(i)}
              className="w-24 h-24 sm:w-28 sm:h-28 bg-indigo-100 hover:bg-indigo-200 text-indigo-900 border-2 border-indigo-800 font-extrabold text-4xl rounded-lg transition-transform duration-300 transform hover:scale-105 disabled:cursor-not-allowed"
              disabled={val !== null || winner || (mode === "PvC" && !isPlayerTurn)}
            >
              {val}
            </button>
          ))}
        </div>

        <div className="bg-white p-4 rounded-lg shadow-lg w-64 border-2 border-purple-800">
          <h2 className="text-xl font-bold text-purple-800 mb-2 text-center">🎯 Scoreboard</h2>
          <div className="space-y-2">
            <div className="flex justify-between font-medium text-blue-900">
              <span>{mode === "PvC" ? "Player (X)" : "Player X"}:</span>
              <span>{playerWins} ({percent(playerWins)}%)</span>
            </div>
            <div className="flex justify-between font-medium text-red-700">
              <span>{mode === "PvC" ? "Computer (O)" : "Player O"}:</span>
              <span>{computerWins} ({percent(computerWins)}%)</span>
            </div>
            <div className="flex justify-between font-medium text-gray-700">
              <span>Draws:</span>
              <span>{draws} ({percent(draws)}%)</span>
            </div>
            <div className="mt-4 border-t pt-2 text-center text-sm text-gray-500">
              Total Games: {totalGames}
            </div>
          </div>
        </div>
      </div>

      <div className="flex gap-2">
        <button
          onClick={resetStats}
          className="bg-purple-700 hover:bg-purple-800 text-white px-6 py-2 rounded-lg shadow-md transition-transform transform hover:scale-105"
        >
          Reset Stats
        </button>
      </div>
    </div>
  );
};

export default Tic;
