'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { clsx } from 'clsx';
import { motion } from 'framer-motion';

const NAV_ITEMS = [
  { label: 'S12', href: '/collection' },
  { label: 'ARCHIVE', href: '/archive' },
  { label: 'THE GRID', href: '/grid' },
];

/**
 * PART 6: NAVIGATION - "The Silent Command"
 * Horizontal nav, 4 items max, no logo.
 * Enforced: Active state is underline, not bold.
 */
export const Navigation = () => {
  const pathname = usePathname();
  
  // Rule: No navigation bar on homepage (Part 5 Page 1 spec)
  if (pathname === '/') return null;

  return (
    <nav className="w-full px-12 py-12 flex justify-start items-center z-50">
      <div className="flex gap-12">
        {NAV_ITEMS.map((item) => {
          const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
          
          return (
            <motion.div
              key={item.label}
              whileHover={{ opacity: 0.8 }}
              transition={{ duration: 0.2 }}
            >
              <Link 
                href={item.href}
                className={clsx(
                  "text-xs tracking-widest uppercase silk-transition relative pb-1",
                  isActive ? "text-bone" : "text-text-muted hover:text-bone"
                )}
              >
                {item.label}
                {isActive && (
                  <motion.div 
                    layoutId="nav-underline"
                    className="absolute bottom-0 left-0 w-full h-px bg-bone"
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  />
                )}
              </Link>
            </motion.div>
          );
        })}
      </div>
    </nav>
  );
};
