// app/faq/page.tsx
import type { Metadata } from 'next';
import { faqs } from '@/content/faqs';
import { buildBreadcrumbSchema, buildFaqSchema } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { FaqAccordion } from '@/components/sections/FaqAccordion';
import { Button } from '@/components/ui/Button';

export const metadata: Metadata = {
  title: 'FAQ',
  description:
    'Frequently asked questions about pre-engineered steel buildings, Kerala wind codes, roofing and working with Indograce Projects in Trivandrum.',
  alternates: { canonical: 'https://indograce.com/faq' },
};

export default function FaqPage() {
  const breadcrumbLd = buildBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'FAQ', url: '/faq' },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbLd} />
      <JsonLd data={buildFaqSchema(faqs)} />

      <div className="pt-[calc(var(--header-h)+48px)] pb-24 bg-[#F4F6FC] min-h-screen">
        <div className="container-forged">
          <p className="font-mono-label text-[#C8141F] mb-4">Technical &amp; Commercial FAQ</p>
          <h1 className="section-h2 mb-6 max-w-3xl">
            Frequently Asked <span className="text-[#E5232E]">Questions</span>
          </h1>
          <p className="text-lg text-[#3D4F7A] max-w-2xl mb-14">
            Answers on PEB engineering, timelines, IS 800 compliance, roofing systems and turnkey
            delivery across Kerala.
          </p>

          <div className="max-w-3xl mb-14">
            <FaqAccordion faqs={faqs} />
          </div>

          <div className="max-w-3xl rounded-[20px] bg-[#FFFFFF] border border-[#D2DCF0] p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6 shadow-sm">
            <div>
              <h2 className="font-display text-2xl text-[#0B1536] mb-1">Still have a question?</h2>
              <p className="text-sm text-[#3D4F7A]">
                Talk directly to our engineering team in Thonnakkal, Trivandrum.
              </p>
            </div>
            <Button href="/contact#quote" variant="primary" size="md" magnetic className="shrink-0">
              Ask Engineering Desk →
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
