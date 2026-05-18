import React, { useState, useEffect } from 'react';
import Bird from './Games/Bird';
import Pipe from './Games/Pipe';


const Birdpage = () => {
  const gameHeight = 600;
  const gameWidth = 400;
  const gravity = 4;
  const jumpHeight = 60;
  const pipeWidth = 50;
  const gap = 150;

  const [birdTop, setBirdTop] = useState(200);
  const [pipeLeft, setPipeLeft] = useState(gameWidth);
  const [pipeHeight, setPipeHeight] = useState(200);
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);

  useEffect(() => {
    let gameInterval;
    if (!gameOver) {
      gameInterval = setInterval(() => {
        setBirdTop((prev) => prev + gravity);
        setPipeLeft((prev) => {
          if (prev <= -pipeWidth) {
            setPipeHeight(Math.floor(Math.random() * 300) + 50);
            setScore((s) => s + 1);
            return gameWidth;
          }
          return prev - 5;
        });
      }, 30);
    }

    return () => clearInterval(gameInterval);
  }, [gameOver]);

  useEffect(() => {
    const isColliding =
      birdTop < 0 ||
      birdTop > gameHeight ||
      (pipeLeft < 80 &&
        pipeLeft + pipeWidth > 0 &&
        (birdTop < pipeHeight || birdTop > pipeHeight + gap));

    if (isColliding) setGameOver(true);
  }, [birdTop, pipeLeft]);

  const handleJump = () => {
    if (!gameOver && birdTop > jumpHeight) {
      setBirdTop((prev) => prev - jumpHeight);
    } else if (gameOver) {
      setBirdTop(200);
      setPipeLeft(gameWidth);
      setScore(0);
      setGameOver(false);
    }
  };

  return (
    <div
      onClick={handleJump}
      className="bg-blue-300 w-[400px] h-[600px] mx-auto mt-10 relative overflow-hidden"
    >
      <h1 className="absolute top-2 left-2 text-white font-bold">Score: {score}</h1>
      {gameOver && (
        <div className="absolute top-1/2 left-1/2 text-center -translate-x-1/2 -translate-y-1/2 text-white text-2xl font-bold">
          Game Over <br />
          Tap to Restart
        </div>
      )}
      <Bird top={birdTop} />
      <Pipe left={pipeLeft} height={pipeHeight} gap={gap} />
    </div>
  );
};

export default Birdpage;
