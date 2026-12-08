'use client';
// components/hero/HeroSection.tsx
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { site } from '@/content/site';
import { Button } from '@/components/ui/Button';
import { HeroBackgroundEffects } from './HeroBackgroundEffects';
import { HERO_VIDEO_SEQUENCE, HeroVideoSequence } from './HeroVideoSequence';
import { usePrefersReducedMotion } from '@/lib/useClientMedia';

function SplitWordsChars({ text, className }: { text: string; className?: string }) {
  const words = text.split(' ');
  return (
    <span className="inline" aria-label={text}>
      {words.map((word, wIdx) => (
        <span key={wIdx} className="inline-block whitespace-nowrap">
          {word.split('').map((char, cIdx) => (
            <span
              key={cIdx}
              data-hero-char
              aria-hidden="true"
              className={`inline-block ${className ?? ''}`}
            >
              {char}
            </span>
          ))}
          {wIdx < words.length - 1 ? <span aria-hidden="true">&nbsp;</span> : null}
        </span>
      ))}
    </span>
  );
}

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const line1Ref = useRef<HTMLSpanElement>(null);
  const line2Ref = useRef<HTMLSpanElement>(null);

  const [activeVideoIndex, setActiveVideoIndex] = useState(0);
  const reducedMotion = usePrefersReducedMotion();
  const activeClip = HERO_VIDEO_SEQUENCE[activeVideoIndex] ?? HERO_VIDEO_SEQUENCE[0];

  useEffect(() => {
    if (reducedMotion || !headlineRef.current) return;

    const ctx = gsap.context(() => {
      const chars = headlineRef.current?.querySelectorAll('[data-hero-char]');
      if (!chars || chars.length === 0) return;

      gsap.from(chars, {
        yPercent: 105,
        duration: 0.72,
        stagger: 0.03,
        ease: 'power4.out',
        clearProps: 'transform',
      });
    }, headlineRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  useEffect(() => {
    const fitLines = () => {
      const h1 = headlineRef.current;
      const container = containerRef.current;
      if (!h1 || !container) return;

      h1.style.fontSize = '';
      const style = window.getComputedStyle(h1);
      const baseFontSize = parseFloat(style.fontSize);
      const availWidth = h1.clientWidth;
      if (!availWidth || !baseFontSize) return;

      const lines = [line1Ref.current, line2Ref.current].filter(Boolean) as HTMLSpanElement[];
      let minRatio = 1;

      lines.forEach((line) => {
        if (window.innerWidth < 700 && line === line2Ref.current) {
          const words = Array.from(line.children) as HTMLElement[];
          words.forEach((w) => {
            if (w.scrollWidth > availWidth) {
              minRatio = Math.min(minRatio, (availWidth / w.scrollWidth) * 0.98);
            }
          });
        } else if (line.scrollWidth > availWidth) {
          minRatio = Math.min(minRatio, (availWidth / line.scrollWidth) * 0.985);
        }
      });

      if (minRatio < 1) {
        h1.style.fontSize = `${Math.floor(baseFontSize * minRatio)}px`;
      }
    };

    fitLines();
    window.addEventListener('resize', fitLines);
    document.fonts?.ready.then(fitLines);

    return () => window.removeEventListener('resize', fitLines);
  }, []);

  return (
    <section
      className="relative min-h-svh flex flex-col justify-between overflow-hidden bg-[#F4F6FC] pt-[84px] md:pt-[104px] pb-20 md:pb-[56px]"
      aria-label="Hero — Indograce Projects"
    >
      {/* Layer 0: Sequential background video reel (4 PEB construction stages) */}
      <HeroVideoSequence
        activeIndex={activeVideoIndex}
        onAdvance={(nextIdx) => setActiveVideoIndex(nextIdx)}
      />

      {/* Layer 1: Subtle radial glow, diagonal beams & architectural blueprint grid */}
      <div className="opacity-50 pointer-events-none" aria-hidden="true">
        <HeroBackgroundEffects />
      </div>
      <div className="absolute inset-0 forged-grid opacity-35 pointer-events-none" aria-hidden="true" />

      {/* Layer 2: Foreground Content */}
      <div
        ref={containerRef}
        className="container-forged relative z-10 flex-1 flex flex-col justify-between w-full"
      >
        <div className="h-2 md:h-4" aria-hidden="true" />

        {/* Row 2 (middle): Headline Block */}
        <div className="my-auto py-4 md:py-6">
          <p className="font-mono-label text-[#C8141F] text-[12px] tracking-[0.14em] mb-[20px]">
            {site.heroKicker}
          </p>

          <h1 ref={headlineRef} className="hero-h1 w-full">
            <span
              ref={line1Ref}
              className="block whitespace-nowrap overflow-hidden pb-[0.08em]"
            >
              <SplitWordsChars text="FORGED" className="hero-forged-fill" />
            </span>
            <span
              ref={line2Ref}
              className="block min-[700px]:whitespace-nowrap overflow-hidden pb-[0.08em]"
            >
              <SplitWordsChars text="IN STEEL." className="hero-steel-outline" />
            </span>
          </h1>
        </div>

        {/* Row 3 (bottom): Subtext left, CTAs right */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pt-4">
          <p className="text-[17px] md:text-[19px] leading-[1.6] text-[#1B2A52] max-w-[520px] md:bg-[#F4F6FC]/78 md:px-4 md:py-3 md:backdrop-blur-[4px] md:rounded-xl md:border md:border-[#D2DCF0]/80">
            {site.description}
          </p>

          <div className="flex flex-wrap items-center gap-4 shrink-0 md:mr-8 lg:mr-6">
            <Button href="/contact#quote" variant="primary" size="lg" magnetic>
              <span>Get a Free Quote</span>
              <span aria-hidden="true">→</span>
            </Button>

            <Button href="/projects" variant="secondary" size="lg" magnetic>
              View Projects
            </Button>
          </div>
        </div>
      </div>

      {/* Bottom-right sequential video HUD controls */}
      <div className="hidden md:flex items-center gap-3 absolute bottom-4 right-[88px] z-10 font-mono text-[11px] tracking-[0.12em] uppercase text-[#0B1536]">
        <span className="inline-flex items-center gap-2 pointer-events-none">
          <span className="w-1.5 h-1.5 rounded-full bg-[#E5232E] animate-pulse" />
          {activeClip.label}
        </span>
        <span className="opacity-40 pointer-events-none">·</span>
        <div className="inline-flex items-center gap-1" role="group" aria-label="Select hero video stage">
          {HERO_VIDEO_SEQUENCE.map((clip, idx) => {
            const isActive = idx === activeVideoIndex;
            return (
              <button
                key={clip.src}
                type="button"
                onClick={() => setActiveVideoIndex(idx)}
                aria-label={`Play stage ${idx + 1}: ${clip.label}`}
                aria-pressed={isActive}
                className={`px-1.5 py-0.5 rounded transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#0B1536] text-[#F4F6FC]'
                    : 'text-[#3D4F7A] hover:text-[#0B1536] hover:bg-[#D2DCF0]/60'
                }`}
              >
                0{idx + 1}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
