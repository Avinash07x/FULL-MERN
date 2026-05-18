import React from "react";
import { useNavigate } from "react-router-dom";

export default function HomePage() {
  const navigate = useNavigate();

  const games = [
    { name: "Tic Tac Toe", path: "/tic" },
    { name: "Nine Men's Morris", path: "/morris" },
    { name: "Bead 16 (5x5)", path: "/bead-5x5" },
    { name: "Bead 16 (Sholo Guti)", path: "/bead-16" },
    { name: "Bird ", path: "/Birdpage" },
    { name: "Tetris3D ", path: "/tetris3D" },
    { name: "Color ", path: "/Color" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-r from-yellow-100 via-blue-100 to-pink-100 flex flex-col items-center justify-center p-6">
      <h1 className="text-4xl font-bold text-blue-900 mb-10">🎮 Classic Board Games</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {games.map((game) => (
          <button
            key={game.name}
            onClick={() => navigate(game.path)}
            className="bg-white text-blue-800 border-2 border-blue-700 px-6 py-4 rounded-xl shadow hover:bg-blue-700 hover:text-white transition-all duration-300 text-xl font-semibold"
          >
            {game.name}
          </button>
        ))}
      </div>

      <p className="mt-12 text-sm text-gray-500">Created with ❤️ using React & Tailwind CSS</p>
    </div>
  );
}
