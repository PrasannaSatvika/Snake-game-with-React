import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, RotateCcw, Skull, Pause } from 'lucide-react';
import { Point, Direction } from '../types';

const GRID_SIZE = 20;
const INITIAL_SNAKE: Point[] = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION: Direction = 'UP';
const GAME_SPEED = 150;

export const SnakeGame: React.FC = () => {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [direction, setDirection] = useState<Direction>(INITIAL_DIRECTION);
  const [isGameOver, setIsGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [isPaused, setIsPaused] = useState(true);
  
  const gameLoopRef = useRef<NodeJS.Timeout | null>(null);

  const generateFood = useCallback((currentSnake: Point[]) => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      const isOnSnake = currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y);
      if (!isOnSnake) break;
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setFood(generateFood(INITIAL_SNAKE));
    setScore(0);
    setIsGameOver(false);
    setIsPaused(false);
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

      // Check collisions
      if (
        newHead.x < 0 || newHead.x >= GRID_SIZE ||
        newHead.y < 0 || newHead.y >= GRID_SIZE ||
        prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)
      ) {
        setIsGameOver(true);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Check food
      if (newHead.x === food.x && newHead.y === food.y) {
        setScore(s => s + 10);
        setFood(generateFood(newSnake));
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, isGameOver, isPaused, generateFood]);

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp': if (direction !== 'DOWN') setDirection('UP'); break;
        case 'ArrowDown': if (direction !== 'UP') setDirection('DOWN'); break;
        case 'ArrowLeft': if (direction !== 'RIGHT') setDirection('LEFT'); break;
        case 'ArrowRight': if (direction !== 'LEFT') setDirection('RIGHT'); break;
        case ' ': setIsPaused(p => !p); break;
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [direction]);

  useEffect(() => {
    if (!isPaused && !isGameOver) {
      gameLoopRef.current = setInterval(moveSnake, GAME_SPEED);
    } else {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    }
    return () => {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    };
  }, [moveSnake, isPaused, isGameOver]);

  return (
    <div className="flex flex-col items-center gap-4 p-4 bg-black border-2 border-[#00ffff]">
      <div className="flex justify-between w-full px-2 items-center">
        <div className="text-[#ff00ff] font-mono text-xl tracking-tighter font-black">
          DATA_COLLECTED: <span className="text-[#00ffff]">{score}</span>
        </div>
        <div className="text-[#00ffff] font-mono text-[8px] uppercase tracking-tighter opacity-50">
          {isPaused ? 'HALTED' : 'EXECUTING'}
        </div>
      </div>

      <div 
        className="relative bg-black border-2 border-[#ff00ff] overflow-hidden"
        style={{ 
          width: GRID_SIZE * 16, 
          height: GRID_SIZE * 16,
          display: 'grid',
          gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
          gridTemplateRows: `repeat(${GRID_SIZE}, 1fr)`
        }}
      >
        {/* Snake */}
        {snake.map((segment, i) => (
          <motion.div
            key={`${i}-${segment.x}-${segment.y}`}
            initial={false}
            animate={{ 
              gridColumnStart: segment.x + 1, 
              gridRowStart: segment.y + 1,
            }}
            className={`rounded-none ${i === 0 ? 'bg-[#00ffff] z-10' : 'bg-[#00ffff]/40'}`}
          />
        ))}

        {/* Food */}
        <motion.div
          animate={{ 
            opacity: [0.4, 1, 0.4]
          }}
          transition={{ repeat: Infinity, duration: 0.5, steps: 2 }}
          style={{ 
            gridColumnStart: food.x + 1, 
            gridRowStart: food.y + 1 
          }}
          className="bg-[#ff00ff]"
        />

        {/* Overlays */}
        <AnimatePresence>
          {(isGameOver || isPaused) && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex flex-col items-center justify-center bg-black/90 z-20"
            >
              {isGameOver ? (
                <>
                  <motion.div 
                    className="mb-4 text-[#ff00ff]"
                  >
                    <Skull size={64} />
                  </motion.div>
                  <h2 className="text-lg font-black text-[#ff00ff] mb-6 tracking-tighter uppercase">FATAL_ERROR</h2>
                  <button 
                    onClick={resetGame}
                    className="px-6 py-2 bg-[#ff00ff] text-black font-bold hover:bg-[#00ffff] transition-colors uppercase text-xs"
                  >
                    REBOOT_SYSTEM
                  </button>
                </>
              ) : (
                <>
                  <motion.div 
                    className="mb-4 text-[#00ffff]"
                  >
                    <Pause size={64} />
                  </motion.div>
                  <h2 className="text-lg font-black text-[#00ffff] mb-6 tracking-tighter uppercase">PROCESS_HALTED</h2>
                  <button 
                    onClick={() => setIsPaused(false)}
                    className="px-6 py-2 bg-[#00ffff] text-black font-bold hover:bg-[#ff00ff] transition-colors uppercase text-xs"
                  >
                    RESUME_EXECUTION
                  </button>
                </>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="text-[#00ffff]/40 text-[8px] font-mono uppercase tracking-widest">
        INPUT: ARROWS // INTERRUPT: SPACE
      </div>
    </div>
  );
};
