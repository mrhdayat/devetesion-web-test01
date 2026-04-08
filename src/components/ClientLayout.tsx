'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LoadingScreen } from '@/components/LoadingScreen';
import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';
import { usePathname } from 'next/navigation';

/**
 * Global layout wrapper
 * Minimal, deliberate transitions per DEVETESION spec
 */
export const ClientLayout = ({ children }: { children: React.ReactNode }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [isMounted, setIsMounted] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setIsMounted(true);
    // Minimum loading duration: 1.2s, max 2.5s
    const timer = setTimeout(() => setIsLoading(false), 1500);

    return () => clearTimeout(timer);
  }, []);

  if (!isMounted) return <div className="bg-bg min-h-screen" />;

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading && <LoadingScreen key="loader" />}
      </AnimatePresence>

      <motion.div 
        className="flex flex-col min-h-screen"
        initial={{ opacity: 0 }}
        animate={{ opacity: isLoading ? 0 : 1 }}
        transition={{ duration: 0.4, delay: 0.2, ease: [0.25, 0, 0.15, 1] }}
      >
        <main className="flex-grow relative z-10">
          {children}
        </main>
        {!isLoading && <Footer />}
      </motion.div>
    </>
  );
};
