'use client';
// components/sections/ProcessPinnedScene.tsx
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useIsDesktop900, usePrefersReducedMotion } from '@/lib/useClientMedia';

gsap.registerPlugin(ScrollTrigger);

const PROCESS_STAGES = [
  {
    step: '01',
    key: 'DESIGN',
    title: 'Design & Structural Engineering',
    badge: 'CAD · STAAD.Pro · IS 800:2007',
    description:
      'Every building starts with site measurements, wind-load analysis for Kerala terrain and detailed structural shop drawings before steel is ordered.',
  },
  {
    step: '02',
    key: 'FABRICATE',
    title: 'Precision Factory Fabrication',
    badge: 'THONNAKKAL WORKSHOP · QC TESTED',
    description:
      'Columns, tapered rafters, purlins and gusset plates are cut, welded, shot-blasted and primed inside our Trivandrum facility for millimeter bolt accuracy.',
  },
  {
    step: '03',
    key: 'ERECT',
    title: 'High-Speed Site Erection',
    badge: 'BOLTED ASSEMBLY · ZERO WASTE',
    description:
      'Pre-fabricated steel bays arrive ready to bolt onto cured anchor pedestals—erecting clear-span portal frames rapidly with minimal site disruption.',
  },
  {
    step: '04',
    key: 'HANDOVER',
    title: 'Cladding, Interiors & Handover',
    badge: 'TURNKEY DELIVERY · READY TO OCCUPY',
    description:
      'Insulated roofing, wall cladding, rolling shutters, mezzanine decks and customized interiors are inspected and handed over on schedule.',
  },
];

function MorphingPortalSVG({ activeStage }: { activeStage: number }) {
  return (
    <div className="relative w-full aspect-[4/3] rounded-[20px] border border-[#1F2B52] bg-[#0B1536] overflow-hidden p-6 flex items-center justify-center shadow-[0_24px_60px_rgba(11,21,54,0.16)]">
      <div className="absolute inset-0 forged-grid-dark opacity-70" aria-hidden="true" />

      <svg
        viewBox="0 0 520 360"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10 w-full h-full"
        role="img"
        aria-label={`Structural process stage: ${PROCESS_STAGES[activeStage]?.title}`}
      >
        <line x1="36" y1="292" x2="484" y2="292" stroke="#34447A" strokeWidth="2" />

        <g className="transition-opacity duration-500" style={{ opacity: activeStage === 0 ? 1 : 0.2 }}>
          <line x1="90" y1="318" x2="430" y2="318" stroke="#FF4B55" strokeWidth="1" />
          <line x1="90" y1="312" x2="90" y2="324" stroke="#FF4B55" strokeWidth="1" />
          <line x1="430" y1="312" x2="430" y2="324" stroke="#FF4B55" strokeWidth="1" />
          <text x="260" y="336" textAnchor="middle" fill="#FF4B55" fontSize="11" fontFamily="monospace">
            CLEAR SPAN · CAD WIREFRAME
          </text>
        </g>

        <g
          className="transition-all duration-500"
          style={{
            opacity: activeStage === 3 ? 1 : 0,
            transform: activeStage === 3 ? 'scale(1)' : 'scale(0.97)',
            transformOrigin: 'center',
          }}
        >
          <polygon
            points="90,292 90,136 260,68 430,136 430,292"
            fill="#1F2B52"
            fillOpacity="0.65"
            stroke="#9FB0D4"
            strokeWidth="2"
          />
          <polyline
            points="72,143 260,64 448,143"
            stroke="#E5232E"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="205" y="196" width="110" height="96" fill="#070B18" stroke="#34447A" strokeWidth="2" />
          <line x1="205" y1="220" x2="315" y2="220" stroke="#1F2B52" strokeWidth="1.5" />
          <line x1="205" y1="244" x2="315" y2="244" stroke="#1F2B52" strokeWidth="1.5" />
          <line x1="205" y1="268" x2="315" y2="268" stroke="#1F2B52" strokeWidth="1.5" />
        </g>

        <path
          d="M140 264 V146 L260 96 L380 146 V264"
          stroke={activeStage === 1 ? '#E5232E' : '#34447A'}
          strokeWidth={activeStage >= 1 ? 3 : 1}
          strokeDasharray={activeStage === 0 ? '6 6' : undefined}
          className="transition-all duration-500"
          style={{ opacity: activeStage >= 1 ? 0.85 : 0.35 }}
        />

        <g className="transition-opacity duration-500" style={{ opacity: activeStage >= 2 ? 1 : 0 }}>
          <line x1="90" y1="136" x2="140" y2="146" stroke="#9FB0D4" strokeWidth="2" />
          <line x1="175" y1="102" x2="200" y2="121" stroke="#9FB0D4" strokeWidth="2" />
          <line x1="260" y1="68" x2="260" y2="96" stroke="#FF4B55" strokeWidth="2.5" />
          <line x1="345" y1="102" x2="320" y2="121" stroke="#9FB0D4" strokeWidth="2" />
          <line x1="430" y1="136" x2="380" y2="146" stroke="#9FB0D4" strokeWidth="2" />
        </g>

        <path
          d="M90 292 V136 L260 68 L430 136 V292"
          stroke={
            activeStage === 0
              ? '#9FB0D4'
              : activeStage === 1
              ? '#FF4B55'
              : '#F4F6FC'
          }
          strokeWidth={activeStage === 0 ? 2 : 7}
          strokeDasharray={activeStage === 0 ? '8 6' : undefined}
          strokeLinejoin="round"
          className="transition-all duration-500"
        />

        {[
          [90, 136],
          [430, 136],
          [260, 68],
          [90, 290],
          [430, 290],
        ].map(([cx, cy], i) => (
          <circle
            key={i}
            cx={cx}
            cy={cy}
            r={activeStage === 0 ? 4 : 6}
            fill={activeStage >= 1 ? '#E5232E' : '#0B1536'}
            stroke="#FF4B55"
            strokeWidth="2"
            className="transition-all duration-300"
          />
        ))}
      </svg>

      <div className="absolute top-4 left-4 right-4 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em]">
        <span className="text-[#FF4B55]">
          STAGE {PROCESS_STAGES[activeStage]?.step} · {PROCESS_STAGES[activeStage]?.key}
        </span>
        <span className="text-[#9FB0D4]">{PROCESS_STAGES[activeStage]?.badge}</span>
      </div>
    </div>
  );
}

export function ProcessPinnedScene() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeStage, setActiveStage] = useState(0);

  const isDesktop900 = useIsDesktop900();
  const reducedMotion = usePrefersReducedMotion();
  const usePinnedScroll = isDesktop900 && !reducedMotion;

  useEffect(() => {
    if (!usePinnedScroll || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: '+=150%',
        pin: true,
        scrub: 0.4,
        onUpdate: (self) => {
          const idx = Math.min(3, Math.floor(self.progress * 4));
          setActiveStage(idx);
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [usePinnedScroll]);

  const current = PROCESS_STAGES[activeStage] ?? PROCESS_STAGES[0];

  return (
    <section
      ref={sectionRef}
      className="py-20 md:py-24 bg-[#F4F6FC] border-t border-[#D2DCF0] min-h-[85vh] flex items-center"
      aria-labelledby="process-heading"
    >
      <div className="container-forged w-full">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-12">
          <h2 id="process-heading" className="section-h2">
            <span className="block text-[#0B1536]">HOW WE</span>
            <span className="block text-[#E5232E]">DELIVER</span>
          </h2>
          <p className="font-mono-label text-[#3D4F7A]">
            DESIGN · FABRICATE · ERECT · HANDOVER
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <MorphingPortalSVG activeStage={activeStage} />
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="grid grid-cols-4 gap-2" role="tablist" aria-label="Construction stages">
              {PROCESS_STAGES.map((stage, idx) => {
                const isActive = idx === activeStage;
                return (
                  <button
                    key={stage.key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveStage(idx)}
                    className={`py-2.5 px-3 rounded-xl font-mono text-[11px] uppercase tracking-wider border transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#E5232E] border-[#E5232E] text-white shadow-[0_8px_24px_rgba(229,35,46,0.35)]'
                        : 'bg-[#FFFFFF] border-[#D2DCF0] text-[#3D4F7A] hover:border-[#8CA1CC] hover:text-[#0B1536]'
                    }`}
                  >
                    {stage.step} {stage.key}
                  </button>
                );
              })}
            </div>

            <div className="rounded-[20px] bg-[#FFFFFF] border border-[#D2DCF0] p-8 shadow-[0_10px_30px_rgba(11,21,54,0.05)]">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#C8141F] mb-3">
                {current.badge}
              </p>
              <h3 className="font-display text-3xl md:text-4xl text-[#0B1536] mb-4">
                {current.title}
              </h3>
              <p className="text-base text-[#3D4F7A] leading-relaxed">{current.description}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
