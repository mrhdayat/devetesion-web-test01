'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export const Footer = () => {
  const pathname = usePathname();
  
  if (pathname === '/') return null;

  return (
    <footer className="w-full py-24 px-6 text-center space-y-4 border-t border-border mt-32">
      {/* Line 1: Brand */}
      <div className="text-sm tracking-[0.5em] font-light uppercase text-bone">
        DEVETƎSION
      </div>
      
      {/* Line 2: Season/Title */}
      <div className="text-[10px] text-text-muted tracking-widest uppercase">
        S12 · MOTORSPORT COUTURE
      </div>
      
      {/* Line 3: Links */}
      <div className="flex justify-center gap-8 text-[10px] text-text-muted tracking-widest uppercase">
        <Link href="/grid" className="hover:text-bone silk-transition">THE GRID</Link>
        <Link href="/archive" className="hover:text-bone silk-transition">ARCHIVE</Link>
      </div>
    </footer>
  );
};
