'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Navigation } from '@/components/Navigation';
import { RitualButton } from '@/components/RitualButton';

/**
 * HOMEPAGE / — Page 1 Specification
 * /enchant: 97% Maximalist feat Minimalist.
 * /overdrive: Monolithic Background & Ritual Access.
 */
export default function Home() {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-between py-12 px-6 overflow-hidden bg-background">
      {/* Background Architectural Markings */}
      <div className="bg-text-vertical opacity-[0.03]">MONOLITH</div>

      {/* Massive Form - Hero Image */}
      <motion.div 
        className="relative w-full max-w-[1800px] h-[60vh] bg-surface overflow-hidden mt-12"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <Image
          src="/images/landscape/Luxury_fashion_campaign_202604080631.jpeg"
          alt="S12 Collection Campaign"
          fill
          className="object-cover grayscale brightness-75 hover:brightness-100 transition-all duration-1000"
          priority
        />
        {/* Technical Overlay */}
        <div className="absolute top-8 left-8 flex flex-col gap-1">
          <div className="w-12 h-[1px] bg-bone/20" />
          <div className="text-[7px] font-mono text-bone/20 tracking-[0.5em] uppercase">Scan_Ref: 001_S12</div>
        </div>
      </motion.div>

      {/* Ritual Interaction Block */}
      <div className="flex flex-col items-center text-center space-y-12 my-auto py-12 z-10">
        <motion.div
          className="text-4xl md:text-6xl luxury-heading"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          S12.
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <RitualButton />
        </motion.div>
      </div>

      <div className="w-full max-w-4xl pb-12 z-10">
        <Navigation />
      </div>

      {/* Floating Coordinate Mark */}
      <div className="absolute bottom-12 right-12 hidden lg:block">
        <div className="text-[8px] tracking-[1em] text-text-muted/20 rotate-90 origin-right font-mono">
          LAT: 45.4642 / LON: 9.1900
        </div>
      </div>

      {/* Central Identifier - Floating subtlely */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.05 }}
        transition={{ duration: 2, delay: 1 }}
      >
        <h1 className="text-[25vw] font-black tracking-tighter uppercase text-white select-none opacity-10">
          S12
        </h1>
      </motion.div>
    </div>
  );
}
