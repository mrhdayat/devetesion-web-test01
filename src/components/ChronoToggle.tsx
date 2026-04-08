'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, Sun, Moon, Sunrise, Sunset } from 'lucide-react';

export type ChronoMode = 'dawn' | 'day' | 'dusk' | 'night';

/**
 * Idea: Chrono-Synchronization Toggle
 * /overdrive: Technical temporal interface.
 * /animate: Liquid theme shifting.
 */
export const ChronoToggle = () => {
  const [mode, setMode] = useState<ChronoMode>('dusk');
  const [isOpen, setIsOpen] = useState(false);

  const protocols = [
    { id: 'dawn', label: 'Protocol_ALPHA', icon: Sunrise, time: '05:00 - 09:00' },
    { id: 'day', label: 'Protocol_BETA', icon: Sun, time: '09:00 - 17:00' },
    { id: 'dusk', label: 'Protocol_GAMMA', icon: Sunset, time: '17:00 - 20:00' },
    { id: 'night', label: 'Protocol_DELTA', icon: Moon, time: '20:00 - 05:00' },
  ];

  useEffect(() => {
    // Auto-detect time on mount
    const hour = new Date().getHours();
    let initialMode: ChronoMode = 'day';
    if (hour >= 5 && hour < 9) initialMode = 'dawn';
    else if (hour >= 9 && hour < 17) initialMode = 'day';
    else if (hour >= 17 && hour < 20) initialMode = 'dusk';
    else initialMode = 'night';
    
    updateTheme(initialMode);
  }, []);

  const updateTheme = (newMode: ChronoMode) => {
    setMode(newMode);
    document.documentElement.setAttribute('data-chrono', newMode);
  };

  return (
    <div className="fixed top-32 right-6 md:right-12 z-[100] flex flex-col items-end gap-4">
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="w-10 h-10 bg-surface border border-border flex items-center justify-center group silk-transition hover:border-bone"
        whileTap={{ scale: 0.95 }}
      >
        <Clock size={16} className="text-text-muted group-hover:text-bone transition-colors" />
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="bg-surface border border-border p-6 w-64 space-y-6 backdrop-blur-xl"
          >
            <header className="space-y-1">
              <div className="text-[8px] tracking-[0.4em] text-text-muted uppercase font-mono">Temporal_Sync</div>
              <div className="text-[10px] text-bone uppercase tracking-widest font-bold">Chrono Protocols</div>
            </header>

            <div className="space-y-2">
              {protocols.map((p) => (
                <button
                  key={p.id}
                  onClick={() => updateTheme(p.id as ChronoMode)}
                  className={`w-full flex items-center justify-between p-3 border transition-all duration-500 ${
                    mode === p.id ? 'border-bone bg-bone/5' : 'border-transparent hover:border-white/10'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <p.icon size={12} className={mode === p.id ? 'text-bone' : 'text-text-muted'} />
                    <div className="text-left">
                      <div className={`text-[9px] tracking-widest uppercase ${mode === p.id ? 'text-bone' : 'text-text-muted'}`}>
                        {p.label}
                      </div>
                      <div className="text-[7px] text-text-muted/40 font-mono tracking-tighter italic">{p.time}</div>
                    </div>
                  </div>
                  {mode === p.id && (
                    <motion.div layoutId="active-dot" className="w-1 h-1 bg-bone rounded-full" />
                  )}
                </button>
              ))}
            </div>

            <footer className="pt-4 border-t border-white/5">
              <div className="text-[7px] text-text-muted/30 uppercase tracking-[0.3em] leading-relaxed">
                Automated synchronization enabled. Manual override active.
              </div>
            </footer>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
