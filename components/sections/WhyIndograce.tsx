'use client';
// components/sections/WhyIndograce.tsx
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { usePrefersReducedMotion } from '@/lib/useClientMedia';

gsap.registerPlugin(ScrollTrigger);

const pillars = [
  {
    code: '01',
    title: 'Faster Construction',
    metric: '[CLIENT TO CONFIRM]',
    description:
      'Factory fabrication in Thonnakkal runs in parallel with site foundation work, compressing handover schedules compared to conventional RCC.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} className="w-6 h-6" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5 14.25 2.25 12 10.5h8.25L9.75 21.75 12 13.5H3.75Z" />
      </svg>
    ),
  },
  {
    code: '02',
    title: 'Engineered to IS 800:2007',
    metric: 'IS 800 · IS 875',
    description:
      'Structural portal frames calculated for Kerala wind loads, monsoon rainfall and seismic requirements before a single beam is cut.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} className="w-6 h-6" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z" />
      </svg>
    ),
  },
  {
    code: '03',
    title: 'Affordable Pricing',
    metric: '[CLIENT TO CONFIRM]',
    description:
      'Direct fabrication and supply from our 16th Milestone facility eliminates middleman markups while optimising steel tonnage per square foot.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} className="w-6 h-6" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
      </svg>
    ),
  },
  {
    code: '04',
    title: 'End-to-End Turnkey',
    metric: '1 PARTNER · FULL SCOPE',
    description:
      'One accountable team from design drawings and steel fabrication to roofing, gates, mezzanine floors and customized interiors.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} className="w-6 h-6" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.429 9.75 2.25 12l4.179 2.25m0-4.5 5.571 3 5.571-3m-11.142 0L2.25 7.5 12 2.25l9.75 5.25-4.179 2.25m0 0L21.75 12l-4.179 2.25m0 0 4.179 2.25L12 21.75 2.25 16.5l4.179-2.25m11.142 0-5.571 3-5.571-3" />
      </svg>
    ),
  },
];

export function WhyIndograce() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const cards = sectionRef.current?.querySelectorAll('[data-why-card]');
      if (!cards || cards.length === 0) return;

      gsap.from(cards, {
        y: 24,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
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

  return (
    <section
      ref={sectionRef}
      className="py-20 md:py-28 bg-[#F4F6FC] border-t border-[#D2DCF0]"
      aria-labelledby="why-indograce-heading"
    >
      <div className="container-forged">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16">
          <h2 id="why-indograce-heading" className="section-h2">
            <span className="block text-[#0B1536]">WHY</span>
            <span className="block text-[#E5232E]">INDOGRACE</span>
          </h2>
          <p className="text-sm md:text-base text-[#3D4F7A] max-w-md">
            Built for Kerala commercial, industrial and residential clients who demand verifiable
            structural engineering without delays.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {pillars.map((item) => (
            <div
              key={item.code}
              data-why-card
              className="rounded-[20px] bg-[#FFFFFF] border border-[#D2DCF0] hover:border-[#8CA1CC] p-7 flex flex-col justify-between transition-all shadow-[0_8px_28px_rgba(11,21,54,0.04)]"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-[#F4F6FC] border border-[#D2DCF0] flex items-center justify-center text-[#E5232E]">
                    {item.icon}
                  </div>
                  <span className="font-mono text-xs text-[#3D4F7A]">{item.code}</span>
                </div>

                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C8141F] mb-2">
                  {item.metric}
                </p>
                <h3 className="font-display text-2xl text-[#0B1536] mb-3">{item.title}</h3>
                <p className="text-sm text-[#3D4F7A] leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
