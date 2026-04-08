'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { LoadingScreen } from '@/components/LoadingScreen';
import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';
import { KineticCursor } from '@/components/KineticCursor';
import { WaveForm } from '@/components/WaveForm';
import { ChronoToggle } from '@/components/ChronoToggle';
import { usePathname } from 'next/navigation';

/**
 * /overdrive: Global atmospheric management.
 * /interaction-design: Theme-aware flashlight interaction.
 */
export const ClientLayout = ({ children }: { children: React.ReactNode }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [isMounted, setIsMounted] = useState(false);
  const pathname = usePathname();
  
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    setIsMounted(true);
    const timer = setTimeout(() => setIsLoading(false), 1600);

    const updateMousePos = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 100;
      const y = (e.clientY / window.innerHeight) * 100;
      document.body.style.setProperty('--mouse-x', `${x}%`);
      document.body.style.setProperty('--mouse-y', `${y}%`);
    };

    window.addEventListener('mousemove', updateMousePos);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('mousemove', updateMousePos);
    };
  }, []);

  if (!isMounted) return <div className="bg-background min-h-screen" />;

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading && <LoadingScreen key="loader" />}
      </AnimatePresence>

      <KineticCursor />
      
      {/* Dynamic Theme Control */}
      <ChronoToggle />

      {/* Idea #10: Progress Indicator Overdrive */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[1px] bg-bone/40 z-[100] origin-left"
        style={{ scaleX }}
      />

      {/* Idea #4: Vertical Architectural Text */}
      <div className="bg-text-vertical">
        {pathname === '/' ? 'Monolith' : pathname.split('/').pop()?.toUpperCase()} _ Archive
      </div>

      {/* Idea #10: Silent Audio-Visual Spectrum (Bottom Left) */}
      <div className="fixed bottom-12 left-12 z-50 group hidden md:block">
        <div className="flex flex-col gap-3">
          <div className="text-[7px] font-mono tracking-[0.4em] text-bone/20 uppercase">Acoustic_Profile: Ambient</div>
          <WaveForm />
        </div>
      </div>

      <motion.div 
        className="flex flex-col min-h-screen"
        initial={{ opacity: 0 }}
        animate={{ opacity: isLoading ? 0 : 1 }}
        transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      >
        <Navigation />
        <main className="flex-grow relative z-10">
          {children}
        </main>
        {!isLoading && <Footer />}
      </motion.div>
    </>
  );
};
