// components/sections/MarqueeBand.tsx
// 4.2 Marquee band: Full-width #E5232E band, white Archivo Black uppercase 26px,
// scrolling all 12 category names separated by "✦" on a 40s linear loop, pauses on hover.

import { categories } from '@/content/categories';

export function MarqueeBand() {
  const items = categories.map((c) => c.title);

  return (
    <div
      className="marquee-wrap relative w-full bg-[#E5232E] py-4 md:py-5 overflow-hidden border-y border-[#FF4B55]/40 select-none"
      aria-label="Steel building services ticker"
    >
      <div className="flex w-max animate-marquee will-change-transform">
        {/* Primary track */}
        <div className="flex items-center shrink-0">
          {items.map((title) => (
            <span
              key={`a-${title}`}
              className="inline-flex items-center font-display text-[22px] md:text-[26px] uppercase tracking-[-0.01em] text-[#FFFFFF] whitespace-nowrap"
            >
              <span className="px-5 md:px-7">{title}</span>
              <span aria-hidden="true" className="text-white/80 text-lg">
                ✦
              </span>
            </span>
          ))}
        </div>

        {/* Duplicate track for seamless loop */}
        <div className="flex items-center shrink-0" aria-hidden="true">
          {items.map((title) => (
            <span
              key={`b-${title}`}
              className="inline-flex items-center font-display text-[22px] md:text-[26px] uppercase tracking-[-0.01em] text-[#FFFFFF] whitespace-nowrap"
            >
              <span className="px-5 md:px-7">{title}</span>
              <span className="text-white/80 text-lg">✦</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

