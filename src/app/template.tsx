'use client';

import { motion } from 'framer-motion';

/**
 * Idea #6: The "Shutter" Page Transition
 * Two monolithic panels that close and open like a vault door or camera shutter.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative">
      {/* Top Shutter */}
      <motion.div
        className="fixed top-0 left-0 w-full h-1/2 bg-background z-[1000] pointer-events-none border-b border-white/5"
        initial={{ y: 0 }}
        animate={{ y: '-100%' }}
        transition={{ duration: 0.8, ease: [0.65, 0, 0.35, 1], delay: 0.2 }}
      />
      
      {/* Bottom Shutter */}
      <motion.div
        className="fixed bottom-0 left-0 w-full h-1/2 bg-background z-[1000] pointer-events-none border-t border-white/5"
        initial={{ y: 0 }}
        animate={{ y: '100%' }}
        transition={{ duration: 0.8, ease: [0.65, 0, 0.35, 1], delay: 0.2 }}
      />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.6 }}
      >
        {children}
      </motion.div>
    </div>
  );
}
