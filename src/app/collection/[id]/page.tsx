'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { useParams } from 'next/navigation';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { SPECIMENS } from '@/lib/constants';

/**
 * LOOK DETAIL / — Full-bleed image + details
 * One look. Full bleed. Details as architectural marks.
 * No zoom, no lightbox, no related products.
 */
export default function LookDetail() {
  const { id } = useParams();
  const specimen = SPECIMENS.find(s => s.id === id);

  if (!specimen) return null;

  const currentIndex = SPECIMENS.indexOf(specimen);
  const prevSpecimen = SPECIMENS[currentIndex - 1] || SPECIMENS[SPECIMENS.length - 1];
  const nextSpecimen = SPECIMENS[currentIndex + 1] || SPECIMENS[0];

  return (
    <div className="min-h-screen bg-bg">
      {/* Navigation Header */}
      <header className="px-6 md:px-12 py-8 flex justify-between items-center border-b border-border">
        <Link 
          href="/collection" 
          className="text-[12px] tracking-wide uppercase text-text-muted hover:text-bone transition-colors flex items-center gap-2"
        >
          <ChevronLeft size={14} />
          S12
        </Link>
        <div className="text-[12px] font-mono tracking-widest text-text-muted">
          {String(currentIndex + 1).padStart(2, '0')} / {SPECIMENS.length.toString().padStart(2, '0')}
        </div>
        <Link 
          href={`/collection/${nextSpecimen.id}`}
          className="text-[12px] tracking-wide uppercase text-text-muted hover:text-bone transition-colors flex items-center gap-2"
        >
          Next
          <ChevronRight size={14} />
        </Link>
      </header>

      {/* Full-bleed Image */}
      <div className="relative w-full aspect-[4/5] md:aspect-auto md:h-[70vh] bg-surface">
        <Image
          src={specimen.image}
          alt={specimen.name}
          fill
          className="object-cover grayscale"
          priority
          sizes="100vw"
        />
      </div>

      {/* Details Section */}
      <div className="px-6 md:px-12 py-24 space-y-12">
        <div className="space-y-4">
          <h1 className="text-2xl md:text-3xl tracking-wide uppercase text-bone font-light">
            Look {specimen.id.padStart(2, '0')}
          </h1>
          <p className="text-[14px] tracking-wide uppercase text-text-muted">
            {specimen.name} — {specimen.color}
          </p>
        </div>

        {/* Technical Details — monospace, fragment style */}
        <div className="space-y-3">
          {specimen.details.map((detail, i) => (
            <p key={i} className="text-[12px] font-mono tracking-wide text-text-muted uppercase">
              {detail}
            </p>
          ))}
        </div>

        {/* CTA Button */}
        <div className="pt-12">
          {specimen.soldOut ? (
            <button 
              disabled
              className="button-ritual opacity-40 cursor-not-allowed"
            >
              SOLD OUT
            </button>
          ) : (
            <button className="button-ritual">
              ADD TO GRID — EARLY ACCESS
            </button>
          )}
        </div>

        {/* Prev/Next Navigation */}
        <div className="pt-24 border-t border-border flex justify-between items-center">
          <Link 
            href={`/collection/${prevSpecimen.id}`}
            className="text-[12px] tracking-wide uppercase text-text-muted hover:text-bone transition-colors flex items-center gap-2"
          >
            <ChevronLeft size={14} />
            Previous
          </Link>
          <Link 
            href={`/collection/${nextSpecimen.id}`}
            className="text-[12px] tracking-wide uppercase text-text-muted hover:text-bone transition-colors flex items-center gap-2"
          >
            Next
            <ChevronRight size={14} />
          </Link>
        </div>
      </div>
    </div>
  );
}
