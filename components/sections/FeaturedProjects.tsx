'use client';
// components/sections/FeaturedProjects.tsx
import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import useEmblaCarousel from 'embla-carousel-react';
import { featuredProjects } from '@/content/projects';

export function FeaturedProjects() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: 'start',
    dragFree: true,
    containScroll: 'trimSnaps',
  });

  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setCanPrev(emblaApi.canScrollPrev());
    setCanNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const raf = requestAnimationFrame(onSelect);
    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', onSelect);
    return () => {
      cancelAnimationFrame(raf);
      emblaApi.off('select', onSelect);
      emblaApi.off('reInit', onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <section
      className="py-20 md:py-28 bg-[#F4F6FC] border-t border-[#D2DCF0] overflow-hidden"
      aria-labelledby="featured-projects-heading"
    >
      <div className="container-forged">
        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <h2 id="featured-projects-heading" className="section-h2">
            <span className="block text-[#0B1536]">FEATURED</span>
            <span className="block text-[#E5232E]">PROJECTS</span>
          </h2>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2">
              <button
                type="button"
                onClick={() => emblaApi?.scrollPrev()}
                disabled={!canPrev}
                aria-label="Previous projects"
                className="w-10 h-10 rounded-full border border-[#D2DCF0] bg-[#FFFFFF] text-[#0B1536] flex items-center justify-center hover:border-[#E5232E] hover:text-[#E5232E] disabled:opacity-35 transition-colors cursor-pointer shadow-sm"
              >
                ←
              </button>
              <button
                type="button"
                onClick={() => emblaApi?.scrollNext()}
                disabled={!canNext}
                aria-label="Next projects"
                className="w-10 h-10 rounded-full border border-[#D2DCF0] bg-[#FFFFFF] text-[#0B1536] flex items-center justify-center hover:border-[#E5232E] hover:text-[#E5232E] disabled:opacity-35 transition-colors cursor-pointer shadow-sm"
              >
                →
              </button>
            </div>

            <Link
              href="/projects"
              className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#C8141F] hover:underline underline-offset-4"
            >
              VIEW ALL →
            </Link>
          </div>
        </div>

        {/* Embla Horizontal Drag / Swipe Carousel */}
        <div ref={emblaRef} className="overflow-hidden cursor-grab active:cursor-grabbing">
          <div className="flex gap-5">
            {featuredProjects.map((project) => (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}`}
                className="group relative flex-[0_0_84%] sm:flex-[0_0_47%] lg:flex-[0_0_calc(25%-15px)] h-[380px] rounded-[20px] overflow-hidden border border-[#D2DCF0] bg-[#0B1536] hover:border-[#E5232E] transition-colors shrink-0 shadow-[0_14px_34px_rgba(11,21,54,0.12)]"
              >
                <Image
                  src={project.coverImage}
                  alt={project.altText}
                  fill
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  sizes="(max-width: 640px) 84vw, (max-width: 1024px) 47vw, 25vw"
                />

                {/* Radial Red Glow + Navy Scrim for sharp white text over photography */}
                <div
                  className="absolute inset-0 pointer-events-none opacity-75 group-hover:opacity-90 transition-opacity duration-300"
                  style={{
                    background:
                      'radial-gradient(circle at 80% 18%, rgba(229,35,46,0.28) 0%, rgba(11,21,54,0.18) 45%, rgba(11,21,54,0.92) 95%)',
                  }}
                  aria-hidden="true"
                />

                <div
                  className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#0B1536] via-[#0B1536]/80 to-transparent pointer-events-none"
                  aria-hidden="true"
                />

                <span
                  aria-hidden="true"
                  className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#E5232E] text-white flex items-center justify-center font-mono text-sm shadow-[0_0_24px_rgba(229,35,46,0.55)] opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300"
                >
                  →
                </span>

                <div className="absolute inset-x-0 bottom-0 p-6 z-10">
                  <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#FF4B55] mb-2">
                    {project.buildingType}
                  </p>
                  <h3 className="font-display text-[26px] leading-[0.95] text-[#F4F6FC]">
                    {project.title}
                  </h3>
                  <p className="text-xs text-[#9FB0D4] mt-2">{project.location}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
