'use client';

import { motion } from 'framer-motion';
import { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';

/**
 * Idea #9: Ritualistic UX
 * Users must hold to enter the archive.
 */
export const RitualButton = () => {
  const [progress, setProgress] = useState(0);
  const [isHolding, setIsHolding] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const router = useRouter();

  const handleStart = () => {
    setIsHolding(true);
    const step = 100 / 40; // 2 seconds at 50ms intervals
    timerRef.current = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(timerRef.current!);
          router.push('/collection');
          return 100;
        }
        return prev + step;
      });
    }, 50);
  };

  const handleEnd = () => {
    setIsHolding(false);
    if (timerRef.current) clearInterval(timerRef.current);
    setProgress(0);
  };

  return (
    <div className="flex flex-col items-center gap-6 relative">
      <button
        onMouseDown={handleStart}
        onMouseUp={handleEnd}
        onMouseLeave={handleEnd}
        onTouchStart={handleStart}
        onTouchEnd={handleEnd}
        className="button-ritual w-64 h-16 group z-10"
      >
        <span className="relative z-20 flex items-center justify-center gap-3">
          {isHolding ? 'Synchronizing...' : 'Hold_to_Access'}
        </span>
        
        {/* Progress Fill */}
        <motion.div 
          className="absolute inset-0 bg-bone/10 origin-left z-0"
          style={{ scaleX: progress / 100 }}
        />
      </button>

      {/* Radial Signal (Maximalist detail) */}
      <AnimatePresence>
        {isHolding && (
          <motion.div 
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 border border-bone/5 rounded-full pointer-events-none"
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1.5, opacity: 1 }}
            exit={{ scale: 2, opacity: 0 }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        )}
      </AnimatePresence>

      <div className="flex flex-col items-center gap-2">
        <div className="text-[8px] tracking-[0.5em] text-text-muted uppercase">
          Required_Hold: 2.0s
        </div>
        <div className="flex gap-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <div 
              key={i} 
              className={`w-1 h-1 rounded-full ${progress > (i + 1) * 20 ? 'bg-bone' : 'bg-white/10'}`} 
            />
          ))}
        </div>
      </div>
    </div>
  );
};

import { AnimatePresence } from 'framer-motion';
