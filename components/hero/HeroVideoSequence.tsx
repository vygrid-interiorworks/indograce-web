'use client';
// components/hero/HeroVideoSequence.tsx
import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '@/lib/useClientMedia';

export interface HeroVideoClip {
  src: string;
  label: string;
  spec: string;
}

export const HERO_VIDEO_SEQUENCE: HeroVideoClip[] = [
  {
    src: '/videos/01-welding.mp4',
    label: '01 · FABRICATION & WELDING',
    spec: 'IS 800:2007 · THONNAKKAL YARD',
  },
  {
    src: '/videos/02-crane-lift.mp4',
    label: '02 · PORTAL FRAME ERECTION',
    spec: 'CRANE RIGGING · BOLTED RAFTER',
  },
  {
    src: '/videos/03-industrial-showcase.mp4',
    label: '03 · INDUSTRIAL PEB FACILITY',
    spec: 'CLEAR SPAN · ARCHITECTURAL CLADDING',
  },
  {
    src: '/videos/04-aerial-finale.mp4',
    label: '04 · AERIAL TURNKEY FINALE',
    spec: 'KERALA PROJECTS · READY FOR HANDOVER',
  },
];

interface HeroVideoSequenceProps {
  activeIndex: number;
  onAdvance: (nextIndex: number) => void;
}

export function HeroVideoSequence({ activeIndex, onAdvance }: HeroVideoSequenceProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoARef = useRef<HTMLVideoElement>(null);
  const videoBRef = useRef<HTMLVideoElement>(null);

  // Track which video element (0 = A, 1 = B) holds the currently visible clip
  const activeSlotRef = useRef<0 | 1>(0);
  const loadedSrcRef = useRef<[string, string]>(['', '']);
  const advancingForIndexRef = useRef<number | null>(null);
  const isInViewRef = useRef<boolean>(true);
  const reducedMotion = usePrefersReducedMotion();

  // Pause when scrolled off-screen or reduced-motion is active
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const syncPlayState = () => {
      const currentVideo = activeSlotRef.current === 0 ? videoARef.current : videoBRef.current;
      const standbyVideo = activeSlotRef.current === 0 ? videoBRef.current : videoARef.current;

      if (standbyVideo && !standbyVideo.paused) {
        standbyVideo.pause();
      }
      if (!currentVideo) return;

      if (reducedMotion || !isInViewRef.current) {
        currentVideo.pause();
      } else {
        currentVideo.play().catch(() => {
          // Ignore autoplay promise rejections during rapid navigation
        });
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isInViewRef.current = entry ? entry.isIntersecting : true;
        syncPlayState();
      },
      { threshold: 0.05 }
    );

    observer.observe(el);
    syncPlayState();

    return () => observer.disconnect();
  }, [reducedMotion]);

  // Load current clip into active slot, preload next clip into standby slot, and crossfade
  useEffect(() => {
    const currentClip = HERO_VIDEO_SEQUENCE[activeIndex];
    const nextIndex = (activeIndex + 1) % HERO_VIDEO_SEQUENCE.length;
    const nextClip = HERO_VIDEO_SEQUENCE[nextIndex];

    const vA = videoARef.current;
    const vB = videoBRef.current;
    if (!vA || !vB || !currentClip || !nextClip) return;

    advancingForIndexRef.current = null;

    // Determine which slot already holds currentClip (if preloaded), else swap
    let targetSlot: 0 | 1 = activeSlotRef.current;
    if (loadedSrcRef.current[0] === currentClip.src) {
      targetSlot = 0;
    } else if (loadedSrcRef.current[1] === currentClip.src) {
      targetSlot = 1;
    } else {
      targetSlot = activeSlotRef.current === 0 ? 1 : 0;
    }

    const standbySlot: 0 | 1 = targetSlot === 0 ? 1 : 0;
    const activeVideo = targetSlot === 0 ? vA : vB;
    const standbyVideo = standbySlot === 0 ? vA : vB;

    activeSlotRef.current = targetSlot;

    if (loadedSrcRef.current[targetSlot] !== currentClip.src) {
      activeVideo.src = currentClip.src;
      loadedSrcRef.current[targetSlot] = currentClip.src;
      activeVideo.load();
    }

    activeVideo.currentTime = 0;
    activeVideo.style.opacity = '1';
    activeVideo.style.zIndex = '2';

    standbyVideo.style.opacity = '0';
    standbyVideo.style.zIndex = '1';

    if (!reducedMotion && isInViewRef.current) {
      activeVideo.play().catch(() => {});
    } else {
      activeVideo.pause();
    }

    // Preload next clip cleanly in background slot after crossfade settles
    const preloadTimer = window.setTimeout(() => {
      if (loadedSrcRef.current[standbySlot] !== nextClip.src) {
        standbyVideo.pause();
        standbyVideo.src = nextClip.src;
        loadedSrcRef.current[standbySlot] = nextClip.src;
        standbyVideo.load();
      }
    }, 650);

    return () => window.clearTimeout(preloadTimer);
  }, [activeIndex, reducedMotion]);

  const triggerAdvance = (slot: 0 | 1) => {
    if (slot !== activeSlotRef.current) return;
    if (advancingForIndexRef.current === activeIndex) return;
    advancingForIndexRef.current = activeIndex;
    onAdvance((activeIndex + 1) % HERO_VIDEO_SEQUENCE.length);
  };

  const handleTimeUpdate = (slot: 0 | 1, video: HTMLVideoElement) => {
    if (slot !== activeSlotRef.current) return;
    if (reducedMotion || !video.duration || Number.isNaN(video.duration)) return;
    // Start crossfade 0.55s before clip ends for seamless transition
    if (video.duration > 1.5 && video.currentTime >= video.duration - 0.55) {
      triggerAdvance(slot);
    }
  };

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none bg-[#F4F6FC]"
    >
      {/* Video A & B double-buffered sequential crossfade layers */}
      <video
        ref={videoARef}
        muted
        playsInline
        preload="auto"
        onTimeUpdate={(e) => handleTimeUpdate(0, e.currentTarget)}
        onEnded={() => triggerAdvance(0)}
        className="absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-700 ease-out"
        style={{ opacity: 1, zIndex: 2 }}
      />
      <video
        ref={videoBRef}
        muted
        playsInline
        preload="auto"
        onTimeUpdate={(e) => handleTimeUpdate(1, e.currentTarget)}
        onEnded={() => triggerAdvance(1)}
        className="absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-700 ease-out"
        style={{ opacity: 0, zIndex: 1 }}
      />

      {/* Light Steel architectural scrim: preserves left typography contrast while showcasing footage cleanly */}
      <div
        className="absolute inset-0 z-[3]"
        style={{
          background:
            'linear-gradient(102deg, rgba(244,246,252,0.92) 0%, rgba(244,246,252,0.82) 38%, rgba(244,246,252,0.42) 72%, rgba(244,246,252,0.52) 100%)',
        }}
      />

      {/* Top navbar + bottom edge feathering into #F4F6FC */}
      <div
        className="absolute inset-x-0 top-0 h-32 z-[4]"
        style={{
          background: 'linear-gradient(to bottom, rgba(244,246,252,0.88) 0%, rgba(244,246,252,0) 100%)',
        }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-36 z-[4]"
        style={{
          background: 'linear-gradient(to top, rgba(244,246,252,0.96) 0%, rgba(244,246,252,0.65) 45%, rgba(244,246,252,0) 100%)',
        }}
      />
    </div>
  );
}

