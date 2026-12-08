// app/about/page.tsx
import type { Metadata } from 'next';
import { site } from '@/content/site';
import { buildBreadcrumbSchema, buildLocalBusinessSchema } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { Button } from '@/components/ui/Button';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Indograce Projects — Trivandrum-based pre-engineered steel building (PEB) and roofing contractor serving Kerala from 16th Milestone, Thonnakkal.',
  alternates: { canonical: 'https://indograce.com/about' },
};

export default function AboutPage() {
  const breadcrumbLd = buildBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'About', url: '/about' },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbLd} />
      <JsonLd data={buildLocalBusinessSchema()} />

      <div className="pt-[calc(var(--header-h)+48px)] pb-24 bg-[#F4F6FC] min-h-screen">
        <section className="pb-16 border-b border-[#D2DCF0]">
          <div className="container-forged">
            <p className="font-mono-label text-[#C8141F] mb-4">About Indograce Projects</p>
            <h1 className="section-h2 mb-6 max-w-4xl">
              Built on Steel. <span className="text-[#E5232E]">Driven by Precision.</span>
            </h1>
            <p className="text-lg text-[#3D4F7A] max-w-2xl leading-relaxed mb-6">
              Headquartered at 16th Milestone, Thonnakkal, Trivandrum, Indograce Projects designs,
              fabricates and erects pre-engineered steel structures, residential trusses, car porches
              and customized interiors across Kerala.
            </p>
            <p className="text-base text-[#3D4F7A] max-w-2xl leading-relaxed mb-8">
              By operating our own structural workshop and installation teams under one roof, we give
              commercial, industrial and residential clients a single accountable partner from first
              sketch to final handover.
            </p>

            <div className="inline-flex items-center gap-3 px-4 py-2.5 rounded-full bg-[#FFFFFF] border border-[#D2DCF0] font-mono text-xs text-[#C8141F] font-semibold">
              [CLIENT TO CONFIRM: Founding year, leadership names &amp; completed sq ft stats]
            </div>
          </div>
        </section>

        <section className="py-20 border-b border-[#D2DCF0]">
          <div className="container-forged">
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  num: '01',
                  label: 'In-House Fabrication',
                  text: 'Structural steel columns, rafters, purlins and gussets are cut, welded and primed at our Thonnakkal facility for consistent dimensional accuracy.',
                },
                {
                  num: '02',
                  label: 'IS 800 & IS 875 Design',
                  text: 'Every structure is engineered to Indian steel construction codes with wind-load and corrosion considerations tailored to Kerala terrain.',
                },
                {
                  num: '03',
                  label: 'Single-Point Turnkey',
                  text: 'One engineering team manages design, fabrication, site erection, roofing, gates, mezzanine decks and customized interiors.',
                },
              ].map((item) => (
                <div
                  key={item.num}
                  className="rounded-[20px] bg-[#FFFFFF] border border-[#D2DCF0] p-8 shadow-sm"
                >
                  <span className="font-mono text-xs font-semibold text-[#C8141F] block mb-4">{item.num}</span>
                  <h2 className="font-display text-2xl text-[#0B1536] mb-3">{item.label}</h2>
                  <p className="text-sm text-[#3D4F7A] leading-relaxed">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="pt-20">
          <div className="container-forged">
            <div className="rounded-[20px] bg-[#E5232E] p-10 md:p-14 flex flex-col md:flex-row md:items-center justify-between gap-8 shadow-[0_20px_50px_rgba(229,35,46,0.28)]">
              <div>
                <p className="font-mono-label text-white/90 mb-2">Thonnakkal · Trivandrum</p>
                <h2 className="font-display text-4xl md:text-5xl text-white">
                  Visit our facility or request a quote.
                </h2>
                <p className="text-white/90 text-sm mt-3">
                  Open {site.hours.display} · Call {site.contact.phone}
                </p>
              </div>
              <Button href="/contact#quote" variant="navy" size="lg" magnetic className="shrink-0">
                Get a Free Quote →
              </Button>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
