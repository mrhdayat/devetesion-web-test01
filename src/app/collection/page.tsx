'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { SPECIMENS } from '@/lib/constants';
import { ScrollReveal } from '@/components/ScrollReveal';

/**
 * COLLECTION / — S12 Collection Grid
 * Dark grid. No fluff. 3 columns desktop, 2 tablet, 1 mobile.
 * 2px gap between images. Hover: opacity 0.9, number reveal.
 */
export default function Collection() {
  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="px-6 md:px-12 py-12 border-b border-border">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <Link 
            href="/" 
            className="text-[12px] tracking-wide uppercase text-text-muted hover:text-bone transition-colors"
          >
            ← Back
          </Link>
          <div className="text-center md:text-right space-y-2">
            <h1 className="text-4xl md:text-5xl luxury-heading">S12</h1>
            <p className="text-[12px] tracking-wide uppercase text-text-muted">MOTORSPORT COUTURE</p>
            <p className="text-[10px] tracking-widest uppercase text-text-muted">30 looks · No restocks</p>
          </div>
        </div>
      </header>

      {/* Grid — 3 cols desktop, 2 tablet, 1 mobile */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[2px] px-[2px] md:px-[2px]">
        {SPECIMENS.map((look, index) => (
          <ScrollReveal key={look.id} delay={index * 0.05}>
            <Link 
              href={`/collection/${look.id}`}
              className="relative aspect-[4/5] bg-surface group block overflow-hidden"
            >
              <Image
                src={look.image}
                alt={look.name}
                fill
                className="object-cover grayscale transition-opacity duration-200 group-hover:opacity-90"
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
              
              {/* Look number — appears on hover at bottom-left */}
              <div className="absolute bottom-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                <span className="text-[12px] font-mono tracking-widest text-bone">
                  {look.id.padStart(2, '0')}
                </span>
              </div>

              {/* Sold out badge */}
              {look.soldOut && (
                <div className="absolute top-4 right-4 bg-bg/90 px-3 py-1 border border-border">
                  <span className="text-[9px] tracking-widest uppercase text-text-muted">Sold Out</span>
                </div>
              )}
            </Link>
          </ScrollReveal>
        ))}
      </div>
    </div>
  );
}
