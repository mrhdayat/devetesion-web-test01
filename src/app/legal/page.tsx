'use client';

import Link from 'next/link';
import { ScrollReveal } from '@/components/ScrollReveal';

/**
 * LEGAL / — Page 6 Specification
 * /clarify: Minimal, clear text. No legalese.
 * /distill: Only back navigation, no footer links.
 */
export default function Legal() {
  return (
    <div className="px-6 md:px-12 py-32 min-h-screen bg-background">
      <ScrollReveal>
        <div className="max-w-2xl mx-auto space-y-32">
          {/* Back Navigation */}
          <Link 
            href="/" 
            className="inline-flex items-center gap-4 text-[10px] tracking-widest uppercase text-text-muted hover:text-bone silk-transition"
          >
            ← Back
          </Link>

          {/* Privacy Policy */}
          <section className="space-y-12">
            <h1 className="text-2xl tracking-widest uppercase text-bone font-light">Privacy Policy</h1>
            <div className="h-px w-24 bg-border" />
            <div className="space-y-6">
              <p className="text-[11px] text-text-muted tracking-wide leading-relaxed uppercase">
                We collect minimal data. Email addresses for The Grid access only.
              </p>
              <p className="text-[11px] text-text-muted tracking-wide leading-relaxed uppercase">
                No third-party tracking. No cookies beyond essential session management.
              </p>
              <p className="text-[11px] text-text-muted tracking-wide leading-relaxed uppercase">
                Data is stored securely and never sold or shared.
              </p>
              <p className="text-[11px] text-text-muted tracking-wide leading-relaxed uppercase">
                Request deletion at any time via email.
              </p>
            </div>
          </section>

          {/* Divider */}
          <div className="h-px w-full bg-border" />

          {/* Terms of Service */}
          <section className="space-y-12">
            <h1 className="text-2xl tracking-widest uppercase text-bone font-light">Terms of Service</h1>
            <div className="h-px w-24 bg-border" />
            <div className="space-y-6">
              <p className="text-[11px] text-text-muted tracking-wide leading-relaxed uppercase">
                All purchases are final. No returns on seasonal collections.
              </p>
              <p className="text-[11px] text-text-muted tracking-wide leading-relaxed uppercase">
                Items ship within 5-7 business days from Milan.
              </p>
              <p className="text-[11px] text-text-muted tracking-wide leading-relaxed uppercase">
                DEVETESION reserves the right to limit quantities.
              </p>
              <p className="text-[11px] text-text-muted tracking-wide leading-relaxed uppercase">
                By accessing this site, you agree to these terms.
              </p>
            </div>
          </section>

          {/* Footer Brand Mark - minimal, per spec */}
          <div className="pt-32 text-center">
            <div className="text-[10px] tracking-[0.5em] uppercase text-text-muted">
              DEVETƎSION
            </div>
          </div>
        </div>
      </ScrollReveal>
    </div>
  );
}
