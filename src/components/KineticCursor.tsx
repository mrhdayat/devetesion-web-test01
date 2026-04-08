'use client';

import { useEffect, useState } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';

/**
 * Idea #5: Kinetic Data Cursor
 * Minimal circle + Maximalist data stream (X/Y coords + ID).
 */
export const KineticCursor = () => {
  const [isHovering, setIsHovered] = useState(false);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 40, stiffness: 150, mass: 0.5 };
  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const moveMouse = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setCoords({ x: e.clientX, y: e.clientY });

      const target = e.target as HTMLElement;
      setIsHovered(!!target.closest('a, button, .interactive'));
    };

    window.addEventListener('mousemove', moveMouse);
    return () => window.removeEventListener('mousemove', moveMouse);
  }, [mouseX, mouseY]);

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999] hidden lg:block">
      <motion.div
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        className="relative flex items-center justify-center"
      >
        {/* Minimalist Core */}
        <motion.div 
          className="w-4 h-4 border border-bone/40 rounded-full"
          animate={{
            scale: isHovering ? 2.5 : 1,
            borderColor: isHovering ? 'rgba(232, 228, 223, 0.8)' : 'rgba(232, 228, 223, 0.2)'
          }}
        />

        {/* Maximalist Data Stream */}
        <div className="absolute left-8 top-0 flex flex-col gap-1 font-mono text-[7px] tracking-widest text-bone/30 uppercase">
          <div className="flex gap-2">
            <span>X:{Math.round(coords.x)}</span>
            <span>Y:{Math.round(coords.y)}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-1 h-1 bg-bone/40 rounded-full animate-pulse" />
            <span>Status: {isHovering ? 'Interactive_Active' : 'Archival_Search'}</span>
          </div>
          {isHovering && (
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }}
              className="text-bone font-bold"
            >
              [ Access_Specimen ]
            </motion.div>
          )}
        </div>

        {/* Tactical Crosshair */}
        <div className="absolute inset-0 flex items-center justify-center opacity-10">
          <div className="w-12 h-[1px] bg-bone absolute" />
          <div className="h-12 w-[1px] bg-bone absolute" />
        </div>
      </motion.div>
    </div>
  );
};
