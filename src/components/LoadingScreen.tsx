'use client';

import { motion } from 'framer-motion';

/**
 * /distill: Minimalist monolithic loading sequence.
 * /animate: Fast fade to dark (200ms) transition.
 * /typeset: Wide tracking, thin weights per Brand DNA.
 */
export const LoadingScreen = () => {
  return (
    <motion.div
      className="fixed inset-0 z-[1000] bg-background flex flex-col items-center justify-center pointer-events-none"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ 
        opacity: 0,
        transition: { duration: 0.4, ease: [0.4, 0, 1, 1] } 
      }}
    >
      <div className="flex flex-col items-center space-y-12">
        {/* Brand Mark */}
        <div className="overflow-hidden">
          <motion.div 
            className="text-[14px] tracking-[0.6em] text-bone uppercase font-light"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            DEVETƎSION
          </motion.div>
        </div>
        
        {/* Technical Progress Line - /distill */}
        <div className="w-48 h-[1px] bg-white/5 relative overflow-hidden">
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

        {/* Status Trace */}
        <motion.div 
          className="text-[8px] tracking-[0.4em] text-text-muted uppercase"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.4 }}
          transition={{ delay: 0.4, duration: 1 }}
        >
          Archive_Access_Validated
        </motion.div>
      </div>
    </motion.div>
  );
};
