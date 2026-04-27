import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Point, Direction } from '../types';
import { GRID_SIZE, INITIAL_SPEED, SPEED_INCREMENT, MIN_SPEED } from '../constants';
import { Trophy, RotateCcw, Play } from 'lucide-react';

interface SnakeGameProps {
  accentColor: string;
}

export const SnakeGame: React.FC<SnakeGameProps> = ({ accentColor }) => {
  const [snake, setSnake] = useState<Point[]>([{ x: 10, y: 10 }]);
  const [food, setFood] = useState<Point>({ x: 15, y: 15 });
  const [direction, setDirection] = useState<Direction>('RIGHT');
  const [isGameOver, setIsGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(true);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [speed, setSpeed] = useState(INITIAL_SPEED);
  
  const gameLoopRef = useRef<number | null>(null);
  const lastDirectionRef = useRef<Direction>('RIGHT');

  const generateFood = useCallback((currentSnake: Point[]): Point => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      const isColliding = currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y);
      if (!isColliding) break;
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake([{ x: 10, y: 10 }]);
    setFood({ x: 15, y: 15 });
    setDirection('RIGHT');
    lastDirectionRef.current = 'RIGHT';
    setIsGameOver(false);
    setIsPaused(false);
    setScore(0);
    setSpeed(INITIAL_SPEED);
  };

  const moveSnake = useCallback(() => {
    if (isGameOver || isPaused) return;

    setSnake(prevSnake => {
      const head = prevSnake[0];
      const newHead = { ...head };

      switch (direction) {
        case 'UP': newHead.y -= 1; break;
        case 'DOWN': newHead.y += 1; break;
        case 'LEFT': newHead.x -= 1; break;
        case 'RIGHT': newHead.x += 1; break;
      }

      // Check wall collision
      if (
        newHead.x < 0 || newHead.x >= GRID_SIZE ||
        newHead.y < 0 || newHead.y >= GRID_SIZE
      ) {
        setIsGameOver(true);
        return prevSnake;
      }

      // Check self collision
      if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
        setIsGameOver(true);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Check food collision
      if (newHead.x === food.x && newHead.y === food.y) {
        setScore(s => {
          const nextScore = s + 10;
          if (nextScore > highScore) setHighScore(nextScore);
          return nextScore;
        });
        setFood(generateFood(newSnake));
        setSpeed(prev => Math.max(MIN_SPEED, prev - SPEED_INCREMENT));
      } else {
        newSnake.pop();
      }

      lastDirectionRef.current = direction;
      return newSnake;
    });
  }, [direction, food, generateFood, highScore, isGameOver, isPaused]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':
          if (lastDirectionRef.current !== 'DOWN') setDirection('UP');
          break;
        case 'ArrowDown':
          if (lastDirectionRef.current !== 'UP') setDirection('DOWN');
          break;
        case 'ArrowLeft':
          if (lastDirectionRef.current !== 'RIGHT') setDirection('LEFT');
          break;
        case 'ArrowRight':
          if (lastDirectionRef.current !== 'LEFT') setDirection('RIGHT');
          break;
        case ' ':
          if (isGameOver) resetGame();
          else setIsPaused(prev => !prev);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isGameOver]);

  useEffect(() => {
    if (!isPaused && !isGameOver) {
      const interval = setInterval(moveSnake, speed);
      return () => clearInterval(interval);
    }
  }, [moveSnake, isPaused, isGameOver, speed]);

  return (
    <div className="relative w-full max-w-2xl flex flex-col items-center justify-center p-4">
      <div 
        className="relative bg-[#050505] border-4 shadow-[0_0_30px_rgba(0,255,65,0.2)]"
        style={{ 
          borderColor: accentColor,
          width: 'clamp(300px, 80vw, 500px)',
          aspectRatio: '1/1'
        }}
      >
        {/* Grid Background */}
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `linear-gradient(${accentColor} 1px, transparent 1px), linear-gradient(90deg, ${accentColor} 1px, transparent 1px)`,
            backgroundSize: `${100 / GRID_SIZE}% ${100 / GRID_SIZE}%`
          }}
        />

        {/* Scanline Effect */}
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-transparent via-[#ffffff05] to-transparent h-4 w-full opacity-50 z-20 mix-blend-overlay"></div>

        {/* Snake segments */}
        {snake.map((segment, i) => (
          <motion.div
            key={`${i}-${segment.x}-${segment.y}`}
            className="absolute"
            style={{
              width: `${100 / GRID_SIZE}%`,
              height: `${100 / GRID_SIZE}%`,
              left: `${(segment.x * 100) / GRID_SIZE}%`,
              top: `${(segment.y * 100) / GRID_SIZE}%`,
              backgroundColor: i === 0 ? accentColor : `${accentColor}cc`,
              boxShadow: i === 0 ? `0 0 10px ${accentColor}` : 'none',
              zIndex: i === 0 ? 10 : 5
            }}
            initial={i === 0 ? false : { scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.1 }}
          />
        ))}

        {/* Food */}
        <motion.div
          className="absolute rounded-full"
          style={{
            width: `${100 / GRID_SIZE}%`,
            height: `${100 / GRID_SIZE}%`,
            left: `${(food.x * 100) / GRID_SIZE}%`,
            top: `${(food.y * 100) / GRID_SIZE}%`,
            backgroundColor: '#FF00FF',
            boxShadow: '0 0 15px #FF00FF',
            zIndex: 15
          }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.8, 1, 0.8]
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        {/* Overlay Screens */}
        <AnimatePresence>
          {(isPaused || isGameOver) && (
            <motion.div 
              className="absolute inset-0 z-30 flex flex-col items-center justify-center backdrop-blur-sm bg-black/60"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {isGameOver ? (
                <div className="flex flex-col items-center gap-4 animate-in fade-in zoom-in duration-300">
                  <div className="text-6xl text-[#FF00FF] mb-2 font-black italic tracking-widest break-words text-center px-4" style={{ textShadow: '0 0 20px #FF00FF' }}>
                    GAME OVER
                  </div>
                  <div className="bg-[#0a0a0a] px-8 py-3 rounded-none border-2 border-[#00FF41] shadow-[4px_4px_0_#00FF41]">
                    <span className="text-[#00FF41]/70 text-xs font-mono uppercase tracking-widest block mb-1">Final Score</span>
                    <span className="text-white font-mono text-3xl">{score}</span>
                  </div>
                  <button 
                    onClick={resetGame}
                    className="mt-6 flex items-center gap-2 px-8 py-3 bg-[#00FF41]/10 border-2 border-[#00FF41] text-[#00FF41] font-bold hover:bg-[#00FF41] hover:text-black transition-colors uppercase tracking-widest text-sm shadow-[0_0_15px_rgba(0,255,65,0.4)]"
                  >
                    <RotateCcw size={18} />
                    Try Again
                  </button>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-4">
                  <Play size={64} style={{ color: accentColor }} className="mb-4 animate-pulse drop-shadow-[0_0_15px_rgba(0,255,65,0.8)]" />
                  <h2 className="text-3xl font-black text-white tracking-[0.2em] italic uppercase">Paused</h2>
                  <button 
                    onClick={() => setIsPaused(false)}
                    className="mt-6 px-10 py-3 border-2 font-bold hover:bg-white text-black transition-colors uppercase tracking-[0.2em] text-sm shadow-[0_0_15px_currentColor]"
                    style={{ borderColor: accentColor, backgroundColor: accentColor }}
                  >
                    Resume
                  </button>
                  <p className="text-zinc-500 text-xs mt-4 font-mono uppercase tracking-widest">Press SPACE to play</p>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Score Floating Panel */}
      <div className="absolute top-2 right-2 sm:top-10 sm:right-10 flex flex-col gap-2 z-20 pointer-events-none">
        <div className="bg-[#0a0a0a] border border-[#00FF41] p-3 px-6 rounded-sm shadow-[4px_4px_0_#00FF41]">
          <div className="text-[10px] uppercase text-[#00FF41]/70 font-bold tracking-widest">Score</div>
          <div className="text-3xl font-mono text-white">{score.toString().padStart(5, '0')}</div>
        </div>
        <div className="bg-[#0a0a0a] border border-[#FF00FF] p-2 px-4 rounded-sm shadow-[2px_2px_0_rgba(255,0,255,0.5)]">
          <div className="text-[9px] uppercase text-[#FF00FF]/70 font-bold tracking-widest">Best</div>
          <div className="text-sm font-mono text-white">{highScore.toString().padStart(5, '0')}</div>
        </div>
      </div>

      <div className="mt-8 flex gap-6 text-[#00FF41]/60 text-xs font-mono uppercase tracking-widest">
        <div className="flex items-center gap-2">
          <kbd className="px-2 py-1 bg-[#0a0a0a] border border-[#00FF41]/50 text-[#00FF41] rounded-sm shadow-[0_0_5px_rgba(0,255,65,0.2)]">Arrows</kbd>
          <span>Navigate</span>
        </div>
        <div className="flex items-center gap-2">
          <kbd className="px-2 py-1 bg-[#0a0a0a] border border-[#00FF41]/50 text-[#00FF41] rounded-sm shadow-[0_0_5px_rgba(0,255,65,0.2)]">Space</kbd>
          <span>Play/Pause</span>
        </div>
      </div>
    </div>
  );
};
