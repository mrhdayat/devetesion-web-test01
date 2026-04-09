'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { clsx } from 'clsx';
import { motion } from 'framer-motion';

const NAV_ITEMS = [
  { id: '01', label: 'S12_COLLECTION', href: '/collection' },
  { id: '02', label: 'ARCHIVAL_DATABASE', href: '/archive' },
  { id: '03', label: 'THE_GRID_SYSTEM', href: '/grid' },
];

/**
 * REVISED NAVIGATION - SCALE ENHANCEMENT
 * /enchant: 97% Maximalist feat Minimalist.
 * Fixed: Increased size and presence.
 */
export const Navigation = () => {
  const pathname = usePathname();

  return (
    <nav className="w-full px-6 md:px-12 py-16 flex flex-col items-center justify-center z-50 relative">
      {/* Monolithic Background Markings */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden opacity-[0.03]">
        <div className="absolute top-1/2 left-0 w-full h-px bg-bone" />
        <div className="absolute top-0 left-1/2 w-px h-full bg-bone" />
      </div>

      {/* Technical Header Labels - Always Visible for scale */}
      <motion.div 
        className="w-full flex justify-between items-center mb-16 border-b border-white/5 pb-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
      >
        <div className="flex gap-6 items-center">
          <div className="w-2.5 h-2.5 bg-bone rounded-full animate-pulse shadow-[0_0_15px_#e8e4df]" />
          <span className="font-mono text-[9px] tracking-[0.6em] text-bone uppercase">Status: Archival_Stream_Active</span>
        </div>
        <div className="text-[9px] font-mono tracking-[0.6em] text-text-muted uppercase hidden sm:block">
          Loc: 45.4642° N, 9.1900° E // MILAN
        </div>
      </motion.div>

      {/* Main Nav Links - Increased Scale */}
      <div className="flex flex-wrap justify-center gap-x-20 gap-y-8 relative">
        {/* Decorative corner Plus signs */}
        <div className="absolute -top-6 -left-12 text-[12px] text-bone/20 font-mono">+</div>
        <div className="absolute -top-6 -right-12 text-[12px] text-bone/20 font-mono">+</div>
        <div className="absolute -bottom-6 -left-12 text-[12px] text-bone/20 font-mono">+</div>
        <div className="absolute -bottom-6 -right-12 text-[12px] text-bone/20 font-mono">+</div>

        {NAV_ITEMS.map((item, index) => {
          const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
          
          return (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + (index * 0.1), duration: 0.8 }}
            >
              <Link 
                href={item.href}
                className={clsx(
                  "group flex flex-col items-center gap-3 transition-all duration-500 ease-out",
                  isActive ? "text-bone" : "text-text-muted hover:text-bone"
                )}
              >
                <div className="flex items-center gap-4">
                  <span className="font-mono text-[9px] opacity-30 group-hover:opacity-100 transition-opacity">
                    [{item.id}]
                  </span>
                  <span className="text-[13px] md:text-[15px] tracking-[0.5em] uppercase font-light">
                    {item.label}
                  </span>
                </div>
                {/* Active Indicator */}
                <div className="relative w-full h-[1.5px] overflow-hidden bg-white/5">
                  <motion.div 
                    className="absolute inset-0 bg-bone origin-left"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: isActive ? 1 : 0 }}
                    whileHover={{ scaleX: 1 }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  />
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </nav>
  );
};
