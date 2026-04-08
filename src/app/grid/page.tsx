'use client';

import Link from 'next/link';
import { ScrollReveal } from '@/components/ScrollReveal';

/**
 * THE GRID / — Page 5 Specification
 * /clarify: Cold, factual copy.
 * /typeset: Minimal size count, wide tracking.
 * /arrange: Balanced spatial rhythm.
 */
export default function TheGrid() {
  return (
    <div className="px-6 md:px-12 py-48 min-h-[80vh] flex flex-col items-center justify-center bg-background">
      <div className="max-w-2xl w-full space-y-48">
        <ScrollReveal>
          <header className="text-center space-y-12">
            <h1 className="text-5xl md:text-7xl luxury-heading">The Grid</h1>
            <div className="w-16 h-px bg-border mx-auto" />
          </header>
        </ScrollReveal>

        {/* Factual Information Block */}
        <div className="grid grid-cols-1 gap-20 text-center md:text-left md:grid-cols-3">
          {[
            { id: '01', text: 'Early access to seasonal collections.' },
            { id: '02', text: 'Behind the lens archival content.' },
            { id: '03', text: 'First purchase window for anomalies.' },
          ].map((item, i) => (
            <ScrollReveal key={item.id} delay={i * 0.1}>
              <div className="space-y-4">
                <div className="text-[10px] tracking-[0.3em] uppercase text-bone">Protocol_{item.id}</div>
                <p className="text-[11px] text-text-muted tracking-wide leading-relaxed uppercase">
                  {item.text}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Membership Tiers */}
        <div className="space-y-24 border-t border-border pt-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-24 items-start">
            <ScrollReveal delay={0.4}>
              <div className="space-y-8">
                <div className="text-[10px] tracking-[0.3em] text-text-muted uppercase">Access_Tier: 01</div>
                <div className="space-y-3">
                  <h3 className="text-2xl tracking-[0.2em] uppercase font-light text-bone">Free: Email list.</h3>
                  <p className="text-[10px] text-text-muted uppercase tracking-widest leading-loose">
                    Standard notification protocol. No prior synchronization.
                  </p>
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.5}>
              <div className="space-y-8">
                <div className="text-[10px] tracking-[0.3em] text-text-muted uppercase">Access_Tier: 02</div>
                <div className="space-y-3">
                  <h3 className="text-2xl tracking-[0.2em] uppercase font-light text-bone">Paid: The Grid Pass.</h3>
                  <p className="text-[10px] text-text-muted uppercase tracking-widest leading-loose">
                    Prioritized archival synchronization. Exclusives included.
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>

          <ScrollReveal delay={0.6}>
            <div className="pt-12 flex flex-col items-center gap-12">
              <button className="button px-24 py-6 w-full md:w-auto text-xs tracking-[0.4em]">
                Join The Grid
              </button>
              <Link href="#" className="text-[10px] tracking-[0.3em] uppercase text-text-muted hover:text-bone silk-transition">
                Authentication Required: [ Enter ]
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </div>
  );
}
