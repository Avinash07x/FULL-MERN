import React, { useRef, useEffect, useState, useCallback } from 'react';
import * as THREE from 'three';

const BOARD_WIDTH = 10;
const BOARD_HEIGHT = 20;
const BLOCK_SIZE = 1;

// Tetris piece definitions
const PIECES = {
  I: {
    shape: [
      [1, 1, 1, 1]
    ],
    color: 0x00ffff
  },
  O: {
    shape: [
      [1, 1],
      [1, 1]
    ],
    color: 0xffff00
  },
  T: {
    shape: [
      [0, 1, 0],
      [1, 1, 1]
    ],
    color: 0x800080
  },
  S: {
    shape: [
      [0, 1, 1],
      [1, 1, 0]
    ],
    color: 0x00ff00
  },
  Z: {
    shape: [
      [1, 1, 0],
      [0, 1, 1]
    ],
    color: 0xff0000
  },
  J: {
    shape: [
      [1, 0, 0],
      [1, 1, 1]
    ],
    color: 0x0000ff
  },
  L: {
    shape: [
      [0, 0, 1],
      [1, 1, 1]
    ],
    color: 0xffa500
  }
};

const PIECE_TYPES = Object.keys(PIECES);

export default function Tetris3D() {
  const mountRef = useRef(null);
  const sceneRef = useRef(null);
  const rendererRef = useRef(null);
  const cameraRef = useRef(null);
  const gameLoopRef = useRef(null);
  const boardRef = useRef([]);
  const currentPieceRef = useRef(null);
  const currentPieceGroupRef = useRef(null);
  const boardGroupRef = useRef(null);
  
  const [score, setScore] = useState(0);
  const [level, setLevel] = useState(1);
  const [lines, setLines] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [isPaused, setPaused] = useState(false);

  // Initialize board
  const initBoard = useCallback(() => {
    boardRef.current = Array(BOARD_HEIGHT).fill().map(() => Array(BOARD_WIDTH).fill(0));
  }, []);

  // Create a block mesh
  const createBlock = useCallback((color, x, y, z) => {
    const geometry = new THREE.BoxGeometry(BLOCK_SIZE, BLOCK_SIZE, BLOCK_SIZE);
    const material = new THREE.MeshLambertMaterial({ color });
    const edges = new THREE.EdgesGeometry(geometry);
    const lineMaterial = new THREE.LineBasicMaterial({ color: 0x000000 });
    
    const group = new THREE.Group();
    const mesh = new THREE.Mesh(geometry, material);
    const wireframe = new THREE.LineSegments(edges, lineMaterial);
    
    group.add(mesh);
    group.add(wireframe);
    group.position.set(x, y, z);
    
    return group;
  }, []);

  // Rotate piece shape
  const rotatePiece = useCallback((shape) => {
    const rows = shape.length;
    const cols = shape[0].length;
    const rotated = Array(cols).fill().map(() => Array(rows).fill(0));
    
    for (let i = 0; i < rows; i++) {
      for (let j = 0; j < cols; j++) {
        rotated[j][rows - 1 - i] = shape[i][j];
      }
    }
    return rotated;
  }, []);

  // Check if position is valid
  const isValidPosition = useCallback((shape, x, y) => {
    for (let i = 0; i < shape.length; i++) {
      for (let j = 0; j < shape[i].length; j++) {
        if (shape[i][j]) {
          const newX = x + j;
          const newY = y + i;
          
          if (newX < 0 || newX >= BOARD_WIDTH || newY >= BOARD_HEIGHT) {
            return false;
          }
          
          if (newY >= 0 && boardRef.current[newY][newX]) {
            return false;
          }
        }
      }
    }
    return true;
  }, []);

  // Place piece on board
  const placePiece = useCallback((piece) => {
    const { shape, color, x, y } = piece;
    
    for (let i = 0; i < shape.length; i++) {
      for (let j = 0; j < shape[i].length; j++) {
        if (shape[i][j]) {
          const boardY = y + i;
          const boardX = x + j;
          
          if (boardY >= 0) {
            boardRef.current[boardY][boardX] = color;
          }
        }
      }
    }
  }, []);

  // Clear completed lines
  const clearLines = useCallback(() => {
    let linesCleared = 0;
    
    for (let i = BOARD_HEIGHT - 1; i >= 0; i--) {
      if (boardRef.current[i].every(cell => cell !== 0)) {
        boardRef.current.splice(i, 1);
        boardRef.current.unshift(Array(BOARD_WIDTH).fill(0));
        linesCleared++;
        i++; // Check the same line again
      }
    }
    
    if (linesCleared > 0) {
      setLines(prev => prev + linesCleared);
      setScore(prev => prev + linesCleared * 100 * level);
      setLevel(prev => Math.floor((lines + linesCleared) / 10) + 1);
    }
  }, [level, lines]);

  // Generate new piece
  const generatePiece = useCallback(() => {
    const type = PIECE_TYPES[Math.floor(Math.random() * PIECE_TYPES.length)];
    const pieceData = PIECES[type];
    
    return {
      type,
      shape: pieceData.shape,
      color: pieceData.color,
      x: Math.floor(BOARD_WIDTH / 2) - Math.floor(pieceData.shape[0].length / 2),
      y: 0
    };
  }, []);

  // Update piece visualization
  const updatePieceVisualization = useCallback((piece) => {
    if (currentPieceGroupRef.current) {
      sceneRef.current.remove(currentPieceGroupRef.current);
    }
    
    const group = new THREE.Group();
    
    for (let i = 0; i < piece.shape.length; i++) {
      for (let j = 0; j < piece.shape[i].length; j++) {
        if (piece.shape[i][j]) {
          const block = createBlock(
            piece.color,
            (piece.x + j - BOARD_WIDTH / 2 + 0.5) * BLOCK_SIZE,
            (BOARD_HEIGHT / 2 - piece.y - i - 0.5) * BLOCK_SIZE,
            0
          );
          group.add(block);
        }
      }
    }
    
    currentPieceGroupRef.current = group;
    sceneRef.current.add(group);
  }, [createBlock]);

  // Update board visualization
  const updateBoardVisualization = useCallback(() => {
    if (boardGroupRef.current) {
      sceneRef.current.remove(boardGroupRef.current);
    }
    
    const group = new THREE.Group();
    
    for (let i = 0; i < BOARD_HEIGHT; i++) {
      for (let j = 0; j < BOARD_WIDTH; j++) {
        if (boardRef.current[i][j]) {
          const block = createBlock(
            boardRef.current[i][j],
            (j - BOARD_WIDTH / 2 + 0.5) * BLOCK_SIZE,
            (BOARD_HEIGHT / 2 - i - 0.5) * BLOCK_SIZE,
            0
          );
          group.add(block);
        }
      }
    }
    
    boardGroupRef.current = group;
    sceneRef.current.add(group);
  }, [createBlock]);

  // Game loop
  const gameLoop = useCallback(() => {
    if (gameOver || isPaused) return;
    
    const piece = currentPieceRef.current;
    if (!piece) return;
    
    const newY = piece.y + 1;
    
    if (isValidPosition(piece.shape, piece.x, newY)) {
      piece.y = newY;
      updatePieceVisualization(piece);
    } else {
      placePiece(piece);
      clearLines();
      updateBoardVisualization();
      
      const newPiece = generatePiece();
      if (!isValidPosition(newPiece.shape, newPiece.x, newPiece.y)) {
        setGameOver(true);
        return;
      }
      
      currentPieceRef.current = newPiece;
      updatePieceVisualization(newPiece);
    }
  }, [gameOver, isPaused, isValidPosition, updatePieceVisualization, placePiece, clearLines, updateBoardVisualization, generatePiece]);

  // Handle keyboard input
  const handleKeyPress = useCallback((event) => {
    if (gameOver || isPaused) return;
    
    const piece = currentPieceRef.current;
    if (!piece) return;
    
    switch (event.code) {
      case 'ArrowLeft':
        if (isValidPosition(piece.shape, piece.x - 1, piece.y)) {
          piece.x -= 1;
          updatePieceVisualization(piece);
        }
        break;
      case 'ArrowRight':
        if (isValidPosition(piece.shape, piece.x + 1, piece.y)) {
          piece.x += 1;
          updatePieceVisualization(piece);
        }
        break;
      case 'ArrowDown':
        if (isValidPosition(piece.shape, piece.x, piece.y + 1)) {
          piece.y += 1;
          updatePieceVisualization(piece);
        }
        break;
      case 'ArrowUp':
      case 'Space':
        const rotatedShape = rotatePiece(piece.shape);
        if (isValidPosition(rotatedShape, piece.x, piece.y)) {
          piece.shape = rotatedShape;
          updatePieceVisualization(piece);
        }
        break;
    }
  }, [gameOver, isPaused, isValidPosition, updatePieceVisualization, rotatePiece]);

  // Initialize Three.js scene
  const initThreeJS = useCallback(() => {
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x000011);
    
    const camera = new THREE.PerspectiveCamera(75, 1, 0.1, 1000);
    camera.position.set(0, 0, 15);
    
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(400, 600);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    
    // Lighting
    const ambientLight = new THREE.AmbientLight(0x404040, 0.4);
    scene.add(ambientLight);
    
    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(5, 5, 10);
    directionalLight.castShadow = true;
    scene.add(directionalLight);
    
    // Board borders
    const borderMaterial = new THREE.LineBasicMaterial({ color: 0x444444 });
    const points = [];
    
    // Left border
    points.push(new THREE.Vector3(-BOARD_WIDTH/2 * BLOCK_SIZE, -BOARD_HEIGHT/2 * BLOCK_SIZE, 0));
    points.push(new THREE.Vector3(-BOARD_WIDTH/2 * BLOCK_SIZE, BOARD_HEIGHT/2 * BLOCK_SIZE, 0));
    
    // Right border
    points.push(new THREE.Vector3(BOARD_WIDTH/2 * BLOCK_SIZE, -BOARD_HEIGHT/2 * BLOCK_SIZE, 0));
    points.push(new THREE.Vector3(BOARD_WIDTH/2 * BLOCK_SIZE, BOARD_HEIGHT/2 * BLOCK_SIZE, 0));
    
    // Bottom border
    points.push(new THREE.Vector3(-BOARD_WIDTH/2 * BLOCK_SIZE, -BOARD_HEIGHT/2 * BLOCK_SIZE, 0));
    points.push(new THREE.Vector3(BOARD_WIDTH/2 * BLOCK_SIZE, -BOARD_HEIGHT/2 * BLOCK_SIZE, 0));
    
    const borderGeometry = new THREE.BufferGeometry().setFromPoints(points);
    const borderLines = new THREE.LineSegments(borderGeometry, borderMaterial);
    scene.add(borderLines);
    
    sceneRef.current = scene;
    cameraRef.current = camera;
    rendererRef.current = renderer;
    
    if (mountRef.current) {
      mountRef.current.appendChild(renderer.domElement);
    }
    
    const animate = () => {
      requestAnimationFrame(animate);
      renderer.render(scene, camera);
    };
    animate();
  }, []);

  // Start new game
  const startNewGame = useCallback(() => {
    setScore(0);
    setLevel(1);
    setLines(0);
    setGameOver(false);
    setPaused(false);
    
    initBoard();
    
    const newPiece = generatePiece();
    currentPieceRef.current = newPiece;
    updatePieceVisualization(newPiece);
    updateBoardVisualization();
    
    if (gameLoopRef.current) {
      clearInterval(gameLoopRef.current);
    }
    
    gameLoopRef.current = setInterval(gameLoop, Math.max(100, 1000 - (level - 1) * 50));
  }, [initBoard, generatePiece, updatePieceVisualization, updateBoardVisualization, gameLoop, level]);

  // Pause/unpause game
  const togglePause = useCallback(() => {
    setPaused(prev => !prev);
  }, []);

  // Setup effects
  useEffect(() => {
    initThreeJS();
    initBoard();
    
    document.addEventListener('keydown', handleKeyPress);
    
    return () => {
      document.removeEventListener('keydown', handleKeyPress);
      if (gameLoopRef.current) {
        clearInterval(gameLoopRef.current);
      }
      if (rendererRef.current && mountRef.current) {
        mountRef.current.removeChild(rendererRef.current.domElement);
      }
    };
  }, [initThreeJS, initBoard, handleKeyPress]);

  // Update game loop speed when level changes
  useEffect(() => {
    if (gameLoopRef.current && !gameOver && !isPaused) {
      clearInterval(gameLoopRef.current);
      gameLoopRef.current = setInterval(gameLoop, Math.max(100, 1000 - (level - 1) * 50));
    }
  }, [level, gameLoop, gameOver, isPaused]);

  // Handle pause state changes
  useEffect(() => {
    if (gameLoopRef.current) {
      clearInterval(gameLoopRef.current);
    }
    
    if (!gameOver && !isPaused) {
      gameLoopRef.current = setInterval(gameLoop, Math.max(100, 1000 - (level - 1) * 50));
    }
  }, [isPaused, gameOver, gameLoop, level]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white p-4">
      <h1 className="text-4xl font-bold mb-4 text-cyan-400">3D Tetris</h1>
      
      <div className="flex gap-8 items-start">
        <div className="bg-gray-800 p-4 rounded-lg">
          <div ref={mountRef} className="border-2 border-gray-600 rounded" />
        </div>
        
        <div className="bg-gray-800 p-6 rounded-lg min-w-[200px]">
          <div className="space-y-4">
            <div className="text-center">
              <div className="text-xl font-semibold text-cyan-400">Score</div>
              <div className="text-2xl font-bold">{score}</div>
            </div>
            
            <div className="text-center">
              <div className="text-xl font-semibold text-green-400">Level</div>
              <div className="text-2xl font-bold">{level}</div>
            </div>
            
            <div className="text-center">
              <div className="text-xl font-semibold text-purple-400">Lines</div>
              <div className="text-2xl font-bold">{lines}</div>
            </div>
            
            <div className="space-y-2">
              <button
                onClick={startNewGame}
                className="w-full bg-green-600 hover:bg-green-700 px-4 py-2 rounded font-semibold transition-colors"
              >
                New Game
              </button>
              
              <button
                onClick={togglePause}
                disabled={gameOver}
                className="w-full bg-yellow-600 hover:bg-yellow-700 disabled:bg-gray-600 px-4 py-2 rounded font-semibold transition-colors"
              >
                {isPaused ? 'Resume' : 'Pause'}
              </button>
            </div>
            
            {gameOver && (
              <div className="text-center bg-red-600 p-3 rounded">
                <div className="text-xl font-bold">Game Over!</div>
              </div>
            )}
            
            {isPaused && !gameOver && (
              <div className="text-center bg-yellow-600 p-3 rounded">
                <div className="text-xl font-bold">Paused</div>
              </div>
            )}
          </div>
        </div>
      </div>
      
      <div className="mt-6 bg-gray-800 p-4 rounded-lg max-w-md">
        <h3 className="text-lg font-semibold mb-2 text-cyan-400">Controls</h3>
        <div className="text-sm space-y-1">
          <div><strong>← →</strong> Move left/right</div>
          <div><strong>↓</strong> Move down faster</div>
          <div><strong>↑ / Space</strong> Rotate piece</div>
        </div>
      </div>
    </div>
  );
}