import React, { useState, useEffect } from 'react';

const ColorMemoryGame = () => {
  const colors = ['bg-red-500', 'bg-blue-500', 'bg-green-500', 'bg-yellow-500', 'bg-purple-500', 'bg-pink-500'];
  const [gameMode, setGameMode] = useState('menu');
  const [cards, setCards] = useState([]);
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);
  const [currentPlayer, setCurrentPlayer] = useState(1);
  const [scores, setScores] = useState({ player1: 0, player2: 0 });
  const [gameWon, setGameWon] = useState(false);
  const [winner, setWinner] = useState('');
  const [isComputerTurn, setIsComputerTurn] = useState(false);
  const [computerMemory, setComputerMemory] = useState(new Map());
  const [computer2Memory, setComputer2Memory] = useState(new Map());
  const [gameSpeed, setGameSpeed] = useState(1000);

  const initializeGame = (mode) => {
    const shuffledCards = [...colors, ...colors]
      .sort(() => Math.random() - 0.5)
      .map((color, index) => ({ id: index, color }));
    
    setCards(shuffledCards);
    setFlipped([]);
    setMatched([]);
    setCurrentPlayer(1);
    setScores({ player1: 0, player2: 0 });
    setGameWon(false);
    setWinner('');
    setGameMode(mode);
    setIsComputerTurn(false);
    setComputerMemory(new Map());
    setComputer2Memory(new Map());
    setGameSpeed(1000);
  };

  const getPlayerName = (player) => {
    if (gameMode === 'vsComputer') {
      return player === 1 ? 'You' : 'Computer';
    }
    if (gameMode === 'autoMode') {
      return player === 1 ? 'AI Blue' : 'AI Red';
    }
    return `Player ${player}`;
  };

  const computerMove = () => {
    if (!isComputerTurn || flipped.length >= 2) return;

    // Shorter delay for more responsive gameplay
    setTimeout(() => {
      const availableCards = cards
        .map((_, index) => index)
        .filter(index => !matched.includes(index) && !flipped.includes(index));

      if (availableCards.length === 0) return;

      const currentMemory = gameMode === 'autoMode' && currentPlayer === 1 ? computer2Memory : computerMemory;
      
      let chosenIndex = null;

      if (flipped.length === 0) {
        for (const [color, indices] of currentMemory.entries()) {
          if (indices.length >= 2) {
            const availableIndex = indices.find(idx => 
              availableCards.includes(idx) && !matched.includes(idx)
            );
            if (availableIndex !== undefined) {
              chosenIndex = availableIndex;
              break;
            }
          }
        }
        
        if (chosenIndex === null) {
          chosenIndex = availableCards[Math.floor(Math.random() * availableCards.length)];
        }
      } else {
        const firstCardIndex = flipped[0];
        const firstCardColor = cards[firstCardIndex].color;
        
        const memorizedIndices = currentMemory.get(firstCardColor) || [];
        const matchIndex = memorizedIndices.find(idx => 
          idx !== firstCardIndex && availableCards.includes(idx)
        );
        
        if (matchIndex !== undefined) {
          chosenIndex = matchIndex;
        } else {
          chosenIndex = availableCards[Math.floor(Math.random() * availableCards.length)];
        }
      }

      if (chosenIndex !== null) {
        handleCardClick(chosenIndex);
      }
    }, gameMode === 'autoMode' ? gameSpeed * 0.3 : 500); // Much faster for responsive play
  };

  useEffect(() => {
    if ((gameMode === 'vsComputer' && currentPlayer === 2 && !gameWon) || 
        (gameMode === 'autoMode' && !gameWon)) {
      setIsComputerTurn(true);
      // Automatically trigger computer move
      if (flipped.length === 0) {
        computerMove();
      }
    } else {
      setIsComputerTurn(false);
    }
  }, [currentPlayer, gameMode, gameWon]);

  // Separate effect to handle computer moves when cards are flipped
  useEffect(() => {
    if (((gameMode === 'vsComputer' && currentPlayer === 2) || gameMode === 'autoMode') && 
        !gameWon && isComputerTurn && flipped.length === 0) {
      computerMove();
    }
  }, [flipped, isComputerTurn, gameMode, currentPlayer, gameWon]);

  useEffect(() => {
    if (flipped.length === 2) {
      const [first, second] = flipped;
      const firstCard = cards[first];
      const secondCard = cards[second];
      
      if (gameMode === 'vsComputer' || gameMode === 'autoMode') {
        const updateMemory = (color, index, memoryMap) => {
          const existing = memoryMap.get(color) || [];
          if (!existing.includes(index)) {
            memoryMap.set(color, [...existing, index]);
          }
        };
        
        if (gameMode === 'autoMode') {
          updateMemory(firstCard.color, first, computerMemory);
          updateMemory(secondCard.color, second, computerMemory);
          updateMemory(firstCard.color, first, computer2Memory);
          updateMemory(secondCard.color, second, computer2Memory);
        } else {
          updateMemory(firstCard.color, first, computerMemory);
          updateMemory(secondCard.color, second, computerMemory);
        }
      }

      if (firstCard.color === secondCard.color) {
        setMatched(prev => [...prev, first, second]);
        setScores(prev => ({
          ...prev,
          [`player${currentPlayer}`]: prev[`player${currentPlayer}`] + 1
        }));
        setFlipped([]);
      } else {
        setTimeout(() => {
          setFlipped([]);
          if (gameMode !== 'solo') {
            setCurrentPlayer(prev => prev === 1 ? 2 : 1);
          }
        }, gameMode === 'autoMode' ? gameSpeed : 1500);
      }
    }
  }, [flipped, cards, currentPlayer, gameMode, computerMemory]);

  useEffect(() => {
    if (matched.length === cards.length && cards.length > 0) {
      setGameWon(true);
      if (gameMode === 'solo') {
        setWinner('Congratulations!');
      } else {
        if (scores.player1 > scores.player2) {
          setWinner(gameMode === 'vsComputer' ? 'You Win!' : 
                   gameMode === 'autoMode' ? 'AI Blue Wins!' : 'Player 1 Wins!');
        } else if (scores.player2 > scores.player1) {
          setWinner(gameMode === 'vsComputer' ? 'Computer Wins!' : 
                   gameMode === 'autoMode' ? 'AI Red Wins!' : 'Player 2 Wins!');
        } else {
          setWinner("It's a Tie!");
        }
      }
    }
  }, [matched, cards, scores, gameMode]);

  const handleCardClick = (index) => {
    if (flipped.length === 2 || flipped.includes(index) || matched.includes(index)) {
      return;
    }
    if (gameMode === 'vsComputer' && currentPlayer === 2 && !isComputerTurn) {
      return;
    }
    if (gameMode === 'autoMode') {
      return;
    }
    setFlipped(prev => [...prev, index]);
  };

  const isCardFlipped = (index) => flipped.includes(index) || matched.includes(index);

  if (gameMode === 'menu') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 flex items-center justify-center p-4">
        <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 shadow-2xl border border-white/20 max-w-md w-full">
          <h1 className="text-4xl font-bold text-white text-center mb-8 tracking-wide">
            🧠 Memory Match
          </h1>
          <div className="space-y-4">
            <button
              onClick={() => initializeGame('solo')}
              className="w-full py-4 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white rounded-xl font-semibold text-lg transition-all duration-200 transform hover:scale-105"
            >
              🎯 Solo Play
            </button>
            <button
              onClick={() => initializeGame('vsComputer')}
              className="w-full py-4 bg-gradient-to-r from-green-500 to-teal-600 hover:from-green-600 hover:to-teal-700 text-white rounded-xl font-semibold text-lg transition-all duration-200 transform hover:scale-105"
            >
              🤖 vs Computer
            </button>
            <button
              onClick={() => initializeGame('vsPlayer')}
              className="w-full py-4 bg-gradient-to-r from-pink-500 to-rose-600 hover:from-pink-600 hover:to-rose-700 text-white rounded-xl font-semibold text-lg transition-all duration-200 transform hover:scale-105"
            >
              👥 vs Player
            </button>
            <button
              onClick={() => initializeGame('autoMode')}
              className="w-full py-4 bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white rounded-xl font-semibold text-lg transition-all duration-200 transform hover:scale-105"
            >
              🤖 Auto Mode (AI vs AI)
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 flex items-center justify-center p-4">
      <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 shadow-2xl border border-white/20">
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold text-white mb-4 tracking-wide">
            🧠 Memory Match
          </h1>
          <div className="flex justify-center gap-4 mb-4">
            <button 
              onClick={() => setGameMode('menu')}
              className="px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg transition-all duration-200 text-sm font-medium border border-white/30 text-white"
            >
              ← Menu
            </button>
            <button 
              onClick={() => initializeGame(gameMode)}
              className="px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg transition-all duration-200 text-sm font-medium border border-white/30 text-white"
            >
              New Game
            </button>
          </div>
        </div>

        {gameMode !== 'solo' && (
          <div className="flex justify-center gap-8 mb-6">
            <div className={`text-center p-3 rounded-lg ${currentPlayer === 1 ? 'bg-blue-500/30 border-2 border-blue-400' : 'bg-white/10'}`}>
              <div className="text-white font-semibold">{getPlayerName(1)}</div>
              <div className="text-2xl font-bold text-blue-400">{scores.player1}</div>
            </div>
            <div className={`text-center p-3 rounded-lg ${currentPlayer === 2 ? 'bg-red-500/30 border-2 border-red-400' : 'bg-white/10'}`}>
              <div className="text-white font-semibold">{getPlayerName(2)}</div>
              <div className="text-2xl font-bold text-red-400">{scores.player2}</div>
            </div>
          </div>
        )}

        {gameMode !== 'solo' && !gameWon && (
          <div className="text-center mb-4">
            <div className="text-white text-lg">
              {gameMode === 'autoMode' ? 
                `🤖 ${getPlayerName(currentPlayer)} is thinking...` :
                isComputerTurn ? '🤖 Computer is thinking...' : 
                `${getPlayerName(currentPlayer)}'s Turn`}
            </div>
          </div>
        )}

        {gameMode === 'autoMode' && !gameWon && (
          <div className="text-center mb-4">
            <div className="flex justify-center gap-2">
              <button
                onClick={() => setGameSpeed(2000)}
                className={`px-3 py-1 rounded ${gameSpeed === 2000 ? 'bg-blue-500' : 'bg-white/20'} text-white text-sm`}
              >
                Slow
              </button>
              <button
                onClick={() => setGameSpeed(1000)}
                className={`px-3 py-1 rounded ${gameSpeed === 1000 ? 'bg-blue-500' : 'bg-white/20'} text-white text-sm`}
              >
                Normal
              </button>
              <button
                onClick={() => setGameSpeed(300)}
                className={`px-3 py-1 rounded ${gameSpeed === 300 ? 'bg-blue-500' : 'bg-white/20'} text-white text-sm`}
              >
                Fast
              </button>
            </div>
          </div>
        )}

        {gameWon && (
          <div className="text-center mb-6 animate-bounce">
            <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-6 py-3 rounded-full inline-block shadow-lg">
              🎉 {winner} 🎉
            </div>
          </div>
        )}

        <div className="grid grid-cols-4 gap-4 max-w-md mx-auto">
          {cards.map((card, index) => (
            <div
              key={card.id}
              onClick={() => handleCardClick(index)}
              className={`
                aspect-square rounded-xl cursor-pointer transform transition-all duration-300 hover:scale-105 active:scale-95
                ${isCardFlipped(index) 
                  ? `${card.color} shadow-lg` 
                  : 'bg-gradient-to-br from-gray-700 to-gray-900 hover:from-gray-600 hover:to-gray-800 shadow-md'
                }
                ${matched.includes(index) ? 'animate-pulse' : ''}
                border-2 border-white/20
                ${(gameMode === 'vsComputer' && currentPlayer === 2 && !isComputerTurn) || gameMode === 'autoMode' ? 'opacity-50 cursor-not-allowed' : ''}
              `}
            >
              <div className="w-full h-full flex items-center justify-center">
                {!isCardFlipped(index) && (
                  <div className="text-2xl opacity-50">?</div>
                )}
                {matched.includes(index) && (
                  <div className="text-white text-2xl animate-bounce">✓</div>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-6 text-white/60 text-sm">
          {gameMode === 'solo' ? 'Find all matching pairs!' : 
           gameMode === 'autoMode' ? 'Watch two AIs compete! Use speed controls above.' :
           'Take turns finding pairs - most matches wins!'}
        </div>
      </div>
    </div>
  );
};

export default ColorMemoryGame;