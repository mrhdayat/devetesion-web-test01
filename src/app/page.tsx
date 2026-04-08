'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';

/**
 * HOMEPAGE / — DEVETESION Main Entry
 * One statement. One image. One link.
 * Minimalist structure, maximalist impact.
 */
export default function Home() {
  return (
    <div className="relative min-h-screen flex flex-col bg-bg">
      {/* Navigation Header */}
      <header className="w-full px-6 md:px-12 py-8 flex justify-between items-center z-50">
        <Link href="/" className="text-[14px] tracking-widest uppercase text-bone font-light hover:opacity-60 transition-opacity">
          DEVETƎSION
        </Link>
        <nav className="flex gap-8">
          <Link href="/collection" className="text-[12px] tracking-wide uppercase text-text-muted hover:text-bone transition-colors">
            Menu
          </Link>
        </nav>
      </header>

      {/* Hero Image — 70% viewport height desktop, 60% mobile */}
      <motion.div 
        className="relative w-full h-[70vh] md:h-[70vh] bg-surface overflow-hidden"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: [0.25, 0, 0.15, 1] }}
      >
        <Image
          src="/images/landscape/Luxury_fashion_campaign_202604080631.jpeg"
          alt="S12 Collection Campaign"
          fill
          className="object-cover grayscale brightness-75"
          priority
          sizes="100vw"
        />
      </motion.div>

      {/* Statement Block */}
      <div className="flex-grow flex flex-col items-center justify-center px-6 md:px-12 py-24 space-y-12">
        <motion.div
          className="text-5xl md:text-7xl luxury-heading"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          S12.
        </motion.div>

        <motion.div
          className="text-[14px] tracking-wide uppercase text-text-muted font-light"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          MOTORSPORT COUTURE
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <Link 
            href="/collection"
            className="button-ritual inline-block"
          >
            SHOP S12
          </Link>
        </motion.div>
      </div>

      {/* Footer — max 3 lines */}
      <footer className="w-full px-6 md:px-12 py-12 border-t border-border">
        <div className="space-y-2">
          <div className="text-[14px] tracking-widest uppercase text-bone font-light">
            DEVETƎSION
          </div>
          <div className="text-[10px] tracking-wide uppercase text-text-muted">
            S12 · Motorsport Couture
          </div>
          <div className="flex gap-6 text-[10px] tracking-widest uppercase text-text-muted">
            <Link href="/grid" className="hover:text-bone transition-colors">The Grid</Link>
            <Link href="/archive" className="hover:text-bone transition-colors">Archive</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
