'use client';

import Link from 'next/link';
import { ScrollReveal } from '@/components/ScrollReveal';

/**
 * THE GRID / — Membership page
 * Exclusive. No hard sell. Just facts.
 */
export default function TheGrid() {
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
      </header>

      <div className="px-6 md:px-12 py-32 max-w-4xl mx-auto space-y-32">
        {/* Title */}
        <ScrollReveal>
          <div className="text-center space-y-8">
            <h1 className="text-5xl md:text-6xl luxury-heading">THE GRID</h1>
            <div className="w-16 h-px bg-border mx-auto" />
          </div>
        </ScrollReveal>

        {/* Benefits */}
        <div className="space-y-12 text-center">
          <ScrollReveal delay={0.1}>
            <p className="text-[14px] tracking-wide uppercase text-text-muted leading-relaxed">
              Early access to collections.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="text-[14px] tracking-wide uppercase text-text-muted leading-relaxed">
              Behind the lens content.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.3}>
            <p className="text-[14px] tracking-wide uppercase text-text-muted leading-relaxed">
              First purchase window.
            </p>
          </ScrollReveal>
        </div>

        {/* Tiers */}
        <div className="space-y-16 pt-16 border-t border-border">
          <ScrollReveal delay={0.4}>
            <div className="text-center space-y-4">
              <div className="text-[10px] tracking-widest uppercase text-text-muted">Access_Tier: 01</div>
              <h3 className="text-2xl tracking-wide uppercase text-bone font-light">Free: Email list.</h3>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.5}>
            <div className="text-center space-y-4">
              <div className="text-[10px] tracking-widest uppercase text-text-muted">Access_Tier: 02</div>
              <h3 className="text-2xl tracking-wide uppercase text-bone font-light">Paid: Early access + exclusives.</h3>
            </div>
          </ScrollReveal>
        </div>

        {/* CTA */}
        <ScrollReveal delay={0.6}>
          <div className="flex flex-col items-center gap-8 pt-12">
            <button className="button-ritual px-16 py-5">
              JOIN THE GRID
            </button>
            <Link 
              href="#" 
              className="text-[10px] tracking-widest uppercase text-text-muted hover:text-bone transition-colors"
            >
              Already a member? [ Enter ]
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}
