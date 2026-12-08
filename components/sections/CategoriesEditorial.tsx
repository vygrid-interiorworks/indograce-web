'use client';
// components/sections/CategoriesEditorial.tsx
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { categories, type CategoryItem } from '@/content/categories';
import { Button } from '@/components/ui/Button';
import { useHasFinePointer, useIsDesktop900, usePrefersReducedMotion } from '@/lib/useClientMedia';

gsap.registerPlugin(ScrollTrigger);

const featuredServices = categories.slice(0, 6);

export function CategoriesEditorial() {
  const sectionRef = useRef<HTMLElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const [hoveredCat, setHoveredCat] = useState<CategoryItem | null>(null);

  const finePointer = useHasFinePointer();
  const isDesktop900 = useIsDesktop900();
  const reducedMotion = usePrefersReducedMotion();
  const showFloatingPreview = finePointer && isDesktop900 && !reducedMotion;

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const rows = sectionRef.current?.querySelectorAll('[data-cat-row]');
      if (!rows || rows.length === 0) return;

      gsap.from(rows, {
        y: 22,
        opacity: 0,
        duration: 0.55,
        stagger: 0.06,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!showFloatingPreview || !previewRef.current) return;
    const x = e.clientX + 24;
    const y = e.clientY - 100;
    previewRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative py-20 md:py-28 bg-[#F4F6FC]"
      aria-labelledby="categories-editorial-heading"
    >
      <div className="container-forged">
        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16">
          <h2 id="categories-editorial-heading" className="section-h2">
            <span className="block text-[#0B1536]">BUILD ANYTHING</span>
            <span className="block text-[#E5232E]">IN STEEL</span>
          </h2>

          <div className="flex items-center gap-4">
            <span className="font-mono-label text-[#C8141F]">FEATURED SERVICES (06 / {categories.length})</span>
            <Link
              href="/services"
              className="font-mono text-xs uppercase tracking-[0.14em] text-[#3D4F7A] hover:text-[#E5232E] transition-colors"
            >
              All Services →
            </Link>
          </div>
        </div>

        {/* Featured Editorial Rows */}
        <div className="border-t border-[#D2DCF0]">
          {featuredServices.map((cat) => (
            <Link
              key={cat.slug}
              href={`/services/${cat.slug}`}
              data-cat-row
              onMouseEnter={() => showFloatingPreview && setHoveredCat(cat)}
              onMouseLeave={() => showFloatingPreview && setHoveredCat(null)}
              className="group block border-b border-[#D2DCF0] hover:bg-[#FFFFFF] hover:shadow-[0_8px_24px_rgba(11,21,54,0.04)] transition-all duration-200 focus-visible:bg-[#FFFFFF]"
            >
              <div className="py-6 md:py-7 px-2 md:px-4 flex flex-col md:flex-row md:items-center justify-between gap-3 md:gap-6 transition-transform duration-300 ease-out md:group-hover:translate-x-4">
                <div className="flex items-baseline gap-4 md:gap-8">
                  <span className="font-mono text-xs md:text-sm font-semibold text-[#C8141F] shrink-0">
                    {cat.number}
                  </span>
                  <h3 className="font-display text-[24px] md:text-[30px] text-[#0B1536] group-hover:text-[#E5232E] transition-colors">
                    {cat.title}
                  </h3>
                </div>

                <div className="flex items-center justify-between md:justify-end gap-6 pl-8 md:pl-0">
                  <span className="text-sm text-[#3D4F7A]">
                    {cat.subcategories.join(' · ')}
                  </span>
                  <span
                    aria-hidden="true"
                    className="text-lg font-mono text-[#E5232E] shrink-0 transition-transform duration-300 group-hover:translate-x-2"
                  >
                    →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* View More CTA to /services */}
        <div className="mt-10 md:mt-12 flex flex-col items-center text-center gap-4">
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#3D4F7A]">
            Plus residential roofing, gates &amp; shutters, mezzanine floors, car porches &amp; interiors
          </p>
          <Button href="/services" variant="primary" size="lg" magnetic>
            <span>View More</span>
            <span aria-hidden="true">→</span>
          </Button>
        </div>
      </div>

      {/* Floating 280x200 photo preview following cursor on desktop */}
      {showFloatingPreview && (
        <div
          ref={previewRef}
          aria-hidden="true"
          className={`fixed top-0 left-0 z-40 w-[280px] h-[200px] rounded-[16px] overflow-hidden border border-[#8CA1CC] bg-[#0B1536] shadow-[0_24px_60px_rgba(11,21,54,0.28)] pointer-events-none transition-opacity duration-200 ${
            hoveredCat ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ willChange: 'transform, opacity' }}
        >
          {hoveredCat && (
            <>
              <Image
                src={hoveredCat.previewImage}
                alt={hoveredCat.title}
                fill
                className="object-cover"
                sizes="280px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1536] via-transparent to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#FF4B55]">
                  {hoveredCat.number}
                </span>
                <span className="font-display text-sm text-[#F4F6FC]">
                  {hoveredCat.title}
                </span>
              </div>
            </>
          )}
        </div>
      )}
    </section>
  );
}
