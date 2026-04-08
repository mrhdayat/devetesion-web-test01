'use client';

import { motion } from 'framer-motion';

/**
 * Loading Screen — DEVETESION entrance
 * Deliberate, heavy transition per brand spec
 * Duration: 1.2s - 2.5s minimum
 */
export const LoadingScreen = () => {
  return (
    <motion.div
      className="fixed inset-0 z-[1000] bg-bg flex flex-col items-center justify-center"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ 
        opacity: 0,
        transition: { duration: 0.3, ease: [0.4, 0, 1, 1] } 
      }}
    >
      <div className="flex flex-col items-center space-y-12">
        {/* Brand Mark */}
        <div className="overflow-hidden">
          <motion.div 
            className="text-[14px] tracking-widest text-bone uppercase font-light"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, ease: [0.25, 0, 0.15, 1] }}
          >
            DEVETƎSION
          </motion.div>
        </div>
        
        {/* Progress Line — fills from left to right */}
        <div className="w-48 h-[1px] bg-border relative overflow-hidden">
          <motion.div 
            className="absolute inset-0 bg-bone origin-left"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ 
              duration: 1.2, 
              ease: [0.65, 0, 0.35, 1],
            }}
          />
        </div>

        {/* Season Text */}
        <motion.div 
          className="text-[10px] tracking-widest text-text-muted uppercase"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          SEASON XII
        </motion.div>
      </div>
    </motion.div>
  );
};
