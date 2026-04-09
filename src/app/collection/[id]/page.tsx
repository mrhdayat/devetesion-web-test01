'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { useParams, notFound } from 'next/navigation';
import { ChevronLeft, ChevronRight, Cpu, Target, Shield } from 'lucide-react';
import { ScrollReveal } from '@/components/ScrollReveal';
import { SPECIMENS } from '@/lib/constants';
import { useState } from 'react';

/**
 * LOOK DETAIL / — Page 3 & Avant-Garde Overdrive
 * /animate: Idea #7: Interactive Anatomy Nodes.
 * /overdrive: Idea #8: Shadow-Play Interaction.
 */
export default function LookDetail() {
  const { id } = useParams();
  const specimen = SPECIMENS.find(s => s.id === id);
  const [activeNode, setActiveNode] = useState<number | null>(null);
  const [mousePos, setMousePosition] = useState({ x: 50, y: 50 });

  if (!specimen) return notFound();

  const currentIndex = SPECIMENS.indexOf(specimen);
  const prevSpecimen = SPECIMENS[currentIndex - 1] || SPECIMENS[SPECIMENS.length - 1];
  const nextSpecimen = SPECIMENS[currentIndex + 1] || SPECIMENS[0];

  const ANATOMY_NODES = [
    { id: 1, x: 35, y: 30, label: 'Kinetic_Sleeve', desc: 'Articulated joints for atmospheric interaction.' },
    { id: 2, x: 55, y: 15, label: 'Reinforced_Collar', desc: 'Structural cast in recycled polymer mass.' },
    { id: 3, x: 65, y: 50, label: 'Modular_Utility', desc: 'Encrypted archival storage interface.' },
  ];

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePosition({ x, y });
  };

  return (
    <div className="flex flex-col min-h-screen bg-background">
      {/* Idea #8: Shadow-Play Full-bleed Image */}
      <section 
        className="relative w-full h-screen bg-surface overflow-hidden group cursor-none"
        onMouseMove={handleMouseMove}
      >
        <motion.div
          className="w-full h-full relative specimen-image-container"
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}
        >
          <Image
            src={specimen.image}
            alt={specimen.name}
            fill
            className="object-cover grayscale"
            priority
          />
          
          {/* Flashlight Effect */}
          <div 
            className="absolute inset-0 pointer-events-none opacity-40 group-hover:opacity-100 transition-all duration-700"
            style={{
              background: `radial-gradient(circle 300px at ${mousePos.x}% ${mousePos.y}%, transparent 0%, rgba(0,0,0,0.6) 100%)`
            }}
          />
        </motion.div>

        {/* Idea #7: Interactive Anatomy Nodes */}
        <div className="absolute inset-0 pointer-events-none group-hover:pointer-events-auto">
          {ANATOMY_NODES.map((node) => (
            <div 
              key={node.id} 
              className="absolute" 
              style={{ left: `${node.x}%`, top: `${node.y}%` }}
            >
              <button 
                onMouseEnter={() => setActiveNode(node.id)}
                onMouseLeave={() => setActiveNode(null)}
                className="relative flex items-center justify-center w-8 h-8 -translate-x-1/2 -translate-y-1/2"
              >
                <div className="w-full h-full border border-bone/20 rounded-full animate-ping absolute opacity-20" />
                <div className="w-1.5 h-1.5 bg-bone rounded-full shadow-[0_0_10px_#e8e4df]" />
                
                <AnimatePresence>
                  {activeNode === node.id && (
                    <motion.div
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 20 }}
                      exit={{ opacity: 0, x: 10 }}
                      className="absolute left-0 bg-background/95 border border-border p-4 w-48 backdrop-blur-md pointer-events-none z-[50]"
                    >
                      <div className="font-mono text-[8px] text-bone/40 mb-1 uppercase tracking-widest">Analysis_Node_{node.id}</div>
                      <div className="text-[10px] text-bone uppercase tracking-widest font-bold mb-2">{node.label}</div>
                      <div className="text-[9px] text-text-muted uppercase leading-relaxed font-light">{node.desc}</div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>
            </div>
          ))}
        </div>

        <div className="absolute bottom-12 left-12 text-[9px] tracking-[0.5em] text-text-muted opacity-20 font-mono uppercase">
          [ Depth_Probe: {Math.round(mousePos.x)} / {Math.round(mousePos.y)} ]
        </div>
      </section>

      {/* Architectural Marks & Details */}
      <section className="px-6 md:px-12 py-48 relative z-10 bg-background">
        <div className="max-w-[1800px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-48">
          <ScrollReveal>
            <div className="space-y-24 text-left">
              <header className="space-y-8">
                <div className="flex items-center gap-4 text-[9px] tracking-[0.5em] text-text-muted uppercase">
                  <Target size={10} /> Registry_Protocol_{specimen.id}
                </div>
                <h1 className="text-6xl md:text-8xl luxury-heading leading-[0.8] text-bone">{specimen.name}</h1>
                <div className="h-px w-24 bg-border" />
                <h2 className="text-xl tracking-[0.3em] text-bone uppercase font-light opacity-60">
                  {specimen.color} {"//"} {specimen.material}
                </h2>
              </header>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="space-y-6">
                  <div className="flex items-center gap-2 text-[10px] tracking-widest text-text-muted uppercase font-mono">
                    <Cpu size={12} /> Tech_Core
                  </div>
                  <div className="space-y-4">
                    {specimen.details.map((detail, i) => (
                      <p key={i} className="font-mono text-[10px] text-text-muted uppercase tracking-[0.2em] leading-relaxed">
                        {detail}
                      </p>
                    ))}
                  </div>
                </div>
                <div className="space-y-6">
                  <div className="flex items-center gap-2 text-[10px] tracking-widest text-text-muted uppercase font-mono">
                    <Shield size={12} /> Guard_Class
                  </div>
                  <div className="text-[10px] text-bone/40 uppercase tracking-widest leading-loose font-mono">
                    Atmospheric interaction shielding. <br/>
                    Reinforced skeletal matrix v4.1. <br/>
                    Environmental sync: Active.
                  </div>
                </div>
              </div>

              <div className="pt-12">
                <button className={`button-ritual ${specimen.soldOut ? 'opacity-30 cursor-not-allowed' : ''}`}>
                  <span className="relative z-10">{specimen.soldOut ? 'Archive_Locked' : 'Access_Specimen'}</span>
                </button>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <div className="flex flex-col justify-center lg:items-end space-y-24 h-full">
              {/* Navigation Counter */}
              <div className="flex items-center gap-24 border-b border-border/40 pb-12 w-full lg:w-auto">
                <Link href={`/collection/${prevSpecimen.id}`} className="group flex items-center gap-4">
                  <ChevronLeft size={14} className="text-text-muted group-hover:text-bone group-hover:-translate-x-1 transition-all duration-300" />
                  <span className="text-[10px] tracking-widest uppercase text-text-muted group-hover:text-bone transition-all duration-300 font-mono">PREV</span>
                </Link>
                
                <div className="font-mono text-xs tracking-[0.8em] text-bone flex items-center">
                  <span className="opacity-40">{specimen.id}</span>
                  <span className="mx-4 text-border">/</span>
                  <span>{SPECIMENS.length.toString().padStart(2, '0')}</span>
                </div>

                <Link href={`/collection/${nextSpecimen.id}`} className="group flex items-center gap-4 text-right">
                  <span className="text-[10px] tracking-widest uppercase text-text-muted group-hover:text-bone transition-all duration-300 font-mono">NEXT</span>
                  <ChevronRight size={14} className="text-text-muted group-hover:text-bone group-hover:translate-x-1 transition-all duration-300" />
                </Link>
              </div>

              <div className="text-[9px] tracking-[0.3em] text-text-muted/40 max-w-[320px] uppercase leading-[2.5] lg:text-right font-mono italic">
                Node_Source: Milan_Archive_4.0 <br/>
                Sync_Status: Verified_Secure <br/>
                Material_Weight: 1.2kg (Forged) <br/>
                Density_Coeff: 400gsm Technical_Silk
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
