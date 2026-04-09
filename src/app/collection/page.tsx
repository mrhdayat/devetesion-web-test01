'use client';

import { motion, type Variants, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { SPECIMENS } from '@/lib/constants';
import { ScrollReveal } from '@/components/ScrollReveal';

/**
 * COLLECTION / — Page 2 & Luxury Overdrive
 * /arrange: Idea #2: Asymmetric Golden Grid.
 * /animate: Idea #3: X-Ray / Blueprint Hover.
 */
export default function Collection() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: 0.3 }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 1, ease: "easeOut" }
    }
  };

  return (
    <div className="px-6 md:px-12 py-12 relative z-10">
      <ScrollReveal>
        <header className="mb-48 flex flex-col md:flex-row justify-between items-baseline gap-4">
          <div className="space-y-6 text-left">
            <h1 className="text-5xl md:text-7xl luxury-heading leading-[0.8] mb-4 text-bone">The Specimens</h1>
            <div className="flex items-center gap-4">
              <div className="h-px w-12 bg-bone" />
              <p className="text-xs text-text-muted tracking-[0.4em] uppercase">Archive_Ref: S12_GLOBAL</p>
            </div>
          </div>
          <div className="text-[9px] tracking-widest text-text-muted/40 uppercase font-mono">
            Scanning_Sequence: Active
          </div>
        </header>
      </ScrollReveal>

      {/* Idea #2: Asymmetric Grid */}
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-12 gap-1 md:gap-4"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {SPECIMENS.map((look, index) => {
          const isLarge = index % 3 === 0;
          const gridSpan = isLarge ? 'md:col-span-8' : 'md:col-span-4';
          const aspect = isLarge ? 'aspect-[16/10]' : 'aspect-[4/5]';

          return (
            <motion.div 
              key={look.id} 
              variants={itemVariants}
              className={`${gridSpan} relative`}
              onMouseEnter={() => setHoveredId(look.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <Link 
                href={`/collection/${look.id}`}
                className={`relative ${aspect} block specimen-image-container group border border-transparent hover:border-bone/10 transition-all duration-700 overflow-hidden`}
              >
                {/* Main Image */}
                <Image
                  src={look.image}
                  alt={look.name}
                  fill
                  className={`object-cover grayscale transition-all duration-[1.2s] ${
                    hoveredId === look.id ? 'opacity-20 scale-105' : 'opacity-80'
                  }`}
                  sizes={isLarge ? "1200px" : "600px"}
                />
                
                {/* Idea #3: Blueprint Hover Overlay */}
                <AnimatePresence>
                  {hoveredId === look.id && (
                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 z-10 p-12 pointer-events-none"
                    >
                      <svg className="w-full h-full stroke-bone/20 fill-none overflow-visible" viewBox="0 0 100 100">
                        <motion.path 
                          d="M0,0 L100,0 L100,100 L0,100 Z" 
                          initial={{ pathLength: 0 }} 
                          animate={{ pathLength: 1 }} 
                          transition={{ duration: 1 }}
                        />
                        <path d="M50,0 L50,100 M0,50 L100,50" strokeWidth="0.1" strokeDasharray="2,2" />
                        <circle cx="50" cy="50" r="40" strokeWidth="0.1" strokeDasharray="4,4" />
                        <text x="5" y="10" className="fill-bone/40 font-mono text-[3px] uppercase">Analysis_Active: v2.4</text>
                        <text x="5" y="95" className="fill-bone/40 font-mono text-[3px] uppercase">ID_Node: {look.id}_S12</text>
                      </svg>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Minimal Meta-data */}
                <div className="absolute bottom-8 left-8 z-20 flex flex-col gap-2 pointer-events-none text-left">
                  <span className="font-mono text-[10px] text-bone tracking-widest opacity-40 group-hover:opacity-100 transition-opacity">
                    SPECIMEN_{look.id}
                  </span>
                  <span className="text-[11px] text-bone tracking-[0.2em] uppercase opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-500 font-light">
                    {look.name}
                  </span>
                </div>

                {look.soldOut && (
                  <div className="absolute top-8 right-8 bg-background/90 px-4 py-2 border border-border z-20">
                    <span className="text-[9px] text-text-muted tracking-widest uppercase">Archive_Locked</span>
                  </div>
                )}
              </Link>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
