'use client';
// components/hero/HeroBackgroundEffects.tsx
// Light Steel Palette atmospheric effects:
// 1. Soft crimson radial glow behind headline
// 2. Three subtle slate-navy architectural light beams
// 3. 26 rising crimson ember sparks

import { useEffect, useState } from 'react';
import { useHasFinePointer, usePrefersReducedMotion } from '@/lib/useClientMedia';

const EMBERS = Array.from({ length: 26 }, (_, i) => {
  const seed = (i * 37 + 13) % 100;
  const seed2 = (i * 53 + 29) % 100;
  return {
    id: i,
    left: `${(seed * 0.96 + 2).toFixed(1)}%`,
    size: 3 + (i % 3),
    duration: `${(5 + (seed2 / 100) * 5).toFixed(2)}s`,
    delay: `-${((seed / 100) * 9).toFixed(2)}s`,
    driftX: `${((seed2 - 50) * 1.4).toFixed(0)}px`,
  };
});

export function HeroBackgroundEffects() {
  const finePointer = useHasFinePointer();
  const reducedMotion = usePrefersReducedMotion();
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (!finePointer || reducedMotion) return;

    const onMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      setMouseOffset({
        x: Math.round(nx * 40),
        y: Math.round(ny * 40),
      });
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [finePointer, reducedMotion]);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
      {/* 1. Large 900px pulsing red radial wash behind hero headline */}
      <div
        className="absolute top-[42%] left-[28%] w-[900px] h-[900px] transition-transform duration-700 ease-out"
        style={{
          transform: reducedMotion
            ? undefined
            : `translate3d(${mouseOffset.x}px, ${mouseOffset.y}px, 0)`,
        }}
      >
        <div
          className="w-full h-full rounded-full animate-hero-glow"
          style={{
            background:
              'radial-gradient(circle, rgba(229,35,46,0.14) 0%, rgba(229,35,46,0.05) 42%, rgba(244,246,252,0) 72%)',
          }}
        />
      </div>

      {/* 2. Three diagonal architectural steel beams */}
      <div
        className="absolute -top-40 left-0 w-[2px] h-[150vh] bg-[#0B1536]/15 animate-beam"
        style={{ animationDelay: '0s', willChange: 'transform, opacity' }}
      />
      <div
        className="absolute -top-40 left-0 w-[2px] h-[150vh] bg-[#0B1536]/15 animate-beam"
        style={{ animationDelay: '3s', willChange: 'transform, opacity' }}
      />
      <div
        className="absolute -top-40 left-0 w-[2px] h-[150vh] bg-[#0B1536]/15 animate-beam"
        style={{ animationDelay: '6s', willChange: 'transform, opacity' }}
      />

      {/* 3. 26 rising crimson ember sparks */}
      {EMBERS.map((ember) => (
        <span
          key={ember.id}
          className="absolute -bottom-4 rounded-full bg-[#E5232E] animate-ember"
          style={
            {
              left: ember.left,
              width: `${ember.size}px`,
              height: `${ember.size}px`,
              boxShadow: '0 0 8px rgba(229, 35, 46, 0.65)',
              '--ember-dur': ember.duration,
              '--ember-delay': ember.delay,
              '--drift-x': ember.driftX,
              willChange: 'transform, opacity',
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
