'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { DNAPillarsIndex } from '@/components/DNAPillarsIndex';
import { ScrollReveal } from '@/components/ScrollReveal';

const SEASONS = [
  { 
    id: 'S16', 
    title: 'Neo-Clergy', 
    descriptor: 'Ecclesiastical silhouettes forged for the digital void.',
    thumbs: [
      '/images/portrait/Model_walking_toward_202604080632_11.jpeg',
      '/images/portrait/Model_walking_toward_202604080632_12.jpeg',
      '/images/portrait/Model_walking_toward_202604080632_13.jpeg'
    ]
  },
  { 
    id: 'FW16', 
    title: 'Carbon Mass', 
    descriptor: 'Brutalist protection systems cast in recycled polymers.',
    thumbs: [
      '/images/portrait/Model_walking_toward_202604080632_14.jpeg',
      '/images/portrait/Model_walking_toward_202604080632_15.jpeg',
      '/images/portrait/Model_walking_toward_202604080632_16.jpeg'
    ]
  },
  { 
    id: 'S15', 
    title: 'Liquid Logic', 
    descriptor: 'Adaptive hydro-repellent membranes built for flow.',
    thumbs: [
      '/images/portrait/Model_walking_toward_202604080632_17.jpeg',
      '/images/portrait/Model_walking_toward_202604080632_18.jpeg',
      '/images/portrait/Model_walking_toward_202604080632_19.jpeg'
    ]
  },
];

/**
 * ARCHIVE / — Page 4 & Layout Guide 2E
 * /arrange: Row-based seasons with 3 thumbnails preview.
 * /distill: Monolithic list aesthetic.
 */
export default function Archive() {
  return (
    <div className="px-6 md:px-12 py-32 min-h-screen bg-background">
      <header className="mb-48 max-w-xl">
        <h1 className="text-4xl luxury-heading">The Archive</h1>
        <p className="text-sm text-text-muted tracking-widest mt-6 uppercase leading-relaxed font-light">
          Closed doors. Silent history. The digital record of forged anomalies. Once the grid clears, it is gone.
        </p>
      </header>

      {/* Row-based Layout: Layout Guide 2E - seasons with 3 thumbnails */}
      <div className="space-y-0 border-t border-border">
        {SEASONS.map((season, index) => (
          <ScrollReveal key={season.id} delay={index * 0.1}>
            <div className="py-20 border-b border-border flex flex-col gap-12 silk-transition hover:bg-surface/40 px-4 md:px-8">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
                <div className="space-y-3">
                  <div className="flex items-center gap-6">
                    <span className="font-mono text-xs text-bone tracking-widest">{season.id}</span>
                    <span className="h-px w-12 bg-border" />
                    <h2 className="text-2xl tracking-widest text-text uppercase font-light">{season.title}</h2>
                  </div>
                  <p className="text-[11px] text-text-muted tracking-wide max-w-md uppercase">{season.descriptor}</p>
                </div>
                
                <Link 
                  href="#" 
                  className="font-mono text-[10px] text-bone uppercase tracking-widest hover:underline underline-offset-8 silk-transition"
                >
                  [ View_Archive ]
                </Link>
              </div>

              {/* Thumbnails Preview: Layout Guide 2E */}
              <div className="grid grid-cols-3 gap-2 max-w-lg">
                {season.thumbs.map((img, i) => (
                  <div key={i} className="relative aspect-[4/5] bg-surface overflow-hidden grayscale hover:grayscale-0 silk-transition">
                    <Image
                      src={img}
                      alt={`${season.title} preview ${i}`}
                      fill
                      className="object-cover"
                      sizes="150px"
                    />
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>

      <footer className="mt-48 text-center mb-48">
        <motion.p 
          className="font-mono text-[11px] text-text-muted uppercase tracking-[0.5em]"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.4 }}
          transition={{ duration: 2 }}
        >
          &quot;Once the grid clears, it&apos;s gone.&quot;
        </motion.p>
      </footer>

      <DNAPillarsIndex />
    </div>
  );
}
