'use client';
// components/layout/PageTransition.tsx
// Red wipe panel sweeping across on route transitions (skipped on initial mount for instant LCP,
// and disabled automatically under prefers-reduced-motion).

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { usePrefersReducedMotion } from '@/lib/useClientMedia';

export function PageTransition() {
  const pathname = usePathname();
  const isFirst = useRef(true);
  const [animKey, setAnimKey] = useState<string | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (isFirst.current) {
      isFirst.current = false;
      return;
    }
    if (reducedMotion) return;

    const frame = requestAnimationFrame(() => {
      setAnimKey(pathname);
    });
    const timer = setTimeout(() => setAnimKey(null), 580);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(timer);
    };
  }, [pathname, reducedMotion]);

  if (reducedMotion) return null;

  return (
    <AnimatePresence>
      {animKey && (
        <motion.div
          key={animKey}
          aria-hidden="true"
          initial={{ scaleX: 0, originX: 0 }}
          animate={{
            scaleX: [0, 1, 1, 0],
            originX: [0, 0, 1, 1],
          }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.55, times: [0, 0.42, 0.58, 1], ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[95] bg-[#E5232E] pointer-events-none"
        />
      )}
    </AnimatePresence>
  );
}

