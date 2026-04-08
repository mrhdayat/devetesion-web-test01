'use client';

import { motion } from 'framer-motion';

/**
 * Idea #10: Monolithic Audio-Visual
 * A silent, slow-moving technical spectrum.
 */
export const WaveForm = () => {
  return (
    <div className="flex items-end gap-[2px] h-4 opacity-20 group-hover:opacity-100 silk-transition">
      {Array.from({ length: 12 }).map((_, i) => (
        <motion.div
          key={i}
          className="w-[1px] bg-bone"
          animate={{
            height: [4, 16, 8, 12, 4],
          }}
          transition={{
            duration: 2 + Math.random() * 2,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.1,
          }}
        />
      ))}
    </div>
  );
};
