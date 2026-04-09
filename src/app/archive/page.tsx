'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ScrollReveal } from '@/components/ScrollReveal';

const SEASONS = [
  { 
    id: 'S16', 
    title: 'NEO-CLERGY', 
    descriptor: 'FW16 · Flooded concrete',
    thumbs: [
      '/images/portrait/Model_walking_toward_202604080632_11.jpeg',
      '/images/portrait/Model_walking_toward_202604080632_12.jpeg',
      '/images/portrait/Model_walking_toward_202604080632_13.jpeg'
    ]
  },
  { 
    id: 'S15', 
    title: 'CARBON MASS', 
    descriptor: 'FW15 · Recycled polymers',
    thumbs: [
      '/images/portrait/Model_walking_toward_202604080632_14.jpeg',
      '/images/portrait/Model_walking_toward_202604080632_15.jpeg',
      '/images/portrait/Model_walking_toward_202604080632_16.jpeg'
    ]
  },
  { 
    id: 'S14', 
    title: 'LIQUID LOGIC', 
    descriptor: 'SS14 · Hydro-repellent membranes',
    thumbs: [
      '/images/portrait/Model_walking_toward_202604080632_17.jpeg',
      '/images/portrait/Model_walking_toward_202604080632_18.jpeg',
      '/images/portrait/Model_walking_toward_202604080632_19.jpeg'
    ]
  },
];

/**
 * ARCHIVE / — Past seasons
 * Each feels like a closed door. Row-based layout.
 */
export default function Archive() {
  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="px-6 md:px-12 py-12 border-b border-border">
        <Link 
          href="/" 
          className="text-[12px] tracking-wide uppercase text-text-muted hover:text-bone transition-colors inline-block mb-8"
        >
          ← Back
        </Link>
        <h1 className="text-4xl md:text-5xl luxury-heading text-center">THE ARCHIVE</h1>
      </header>

      {/* Season Rows */}
      <div className="divide-y divide-border">
        {SEASONS.map((season, index) => (
          <ScrollReveal key={season.id} delay={index * 0.1}>
            <div className="px-6 md:px-12 py-16 hover:bg-surface/40 transition-colors">
              <div className="flex flex-col md:flex-row justify-between items-start gap-8 mb-12">
                <div className="space-y-4">
                  <div className="flex items-center gap-6">
                    <span className="text-[12px] font-mono tracking-widest text-bone">{season.id}</span>
                    <div className="w-12 h-px bg-border" />
                    <h2 className="text-2xl tracking-widest uppercase text-text font-light">{season.title}</h2>
                  </div>
                  <p className="text-[11px] tracking-wide uppercase text-text-muted max-w-md">
                    {season.descriptor}
                  </p>
                </div>
                <Link 
                  href="#" 
                  className="text-[10px] font-mono tracking-widest uppercase text-bone hover:underline underline-offset-4"
                >
                  [→]
                </Link>
              </div>

              {/* Thumbnail Previews */}
              <div className="grid grid-cols-3 gap-2 max-w-lg">
                {season.thumbs.map((img, i) => (
                  <div key={i} className="relative aspect-[4/5] bg-surface overflow-hidden">
                    <Image
                      src={img}
                      alt={`${season.title} preview ${i + 1}`}
                      fill
                      className="object-cover grayscale hover:grayscale-0 transition-all duration-300"
                      sizes="150px"
                    />
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>

      {/* Quote */}
      <footer className="px-6 md:px-12 py-24 text-center">
        <p className="text-[12px] italic tracking-wide uppercase text-text-muted">
          &quot;Once the grid clears, it&apos;s gone.&quot;
        </p>
      </footer>
    </div>
  );
}
