'use client';
// components/layout/CustomCursor.tsx
// Small red ring that grows on interactive elements — desktop fine pointer only.

import { useEffect, useRef, useState } from 'react';
import { useHasFinePointer, usePrefersReducedMotion } from '@/lib/useClientMedia';

export function CustomCursor() {
  const finePointer = useHasFinePointer();
  const reducedMotion = usePrefersReducedMotion();
  const ringRef = useRef<HTMLDivElement>(null);
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);

  const enabled = finePointer && !reducedMotion;

  useEffect(() => {
    if (!enabled) return;

    let mx = -100;
    let my = -100;
    let cx = -100;
    let cy = -100;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (!visible) setVisible(true);

      const target = e.target as HTMLElement | null;
      const isInteractive = Boolean(
        target?.closest('a, button, [role="button"], input, select, textarea, [data-cursor="grow"]')
      );
      setHovering(isInteractive);
    };

    const onLeave = () => setVisible(false);

    const loop = () => {
      cx += (mx - cx) * 0.22;
      cy += (my - cy) * 0.22;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%) scale(${hovering ? 1.75 : 1})`;
      }
      rafId = requestAnimationFrame(loop);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    rafId = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      cancelAnimationFrame(rafId);
    };
  }, [enabled, hovering, visible]);

  if (!enabled) return null;

  return (
    <div
      ref={ringRef}
      aria-hidden="true"
      className={`fixed top-0 left-0 z-[80] w-6 h-6 rounded-full border-[1.5px] border-[#E5232E] pointer-events-none transition-opacity duration-150 ${
        visible ? 'opacity-90' : 'opacity-0'
      } ${hovering ? 'bg-[#E5232E]/15 shadow-[0_0_20px_rgba(229,35,46,0.35)]' : ''}`}
      style={{ willChange: 'transform' }}
    />
  );
}

