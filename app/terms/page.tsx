// app/terms/page.tsx
import type { Metadata } from 'next';
import { site } from '@/content/site';
import { buildBreadcrumbSchema } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';

export const metadata: Metadata = {
  title: 'Terms of Use',
  description: 'Terms of use for Indograce Projects website and structural estimation enquiries.',
  alternates: { canonical: 'https://indograce.com/terms' },
};

export default function TermsPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'Terms', url: '/terms' }])} />
      <div className="pt-[calc(var(--header-h)+48px)] pb-24 bg-[#F4F6FC] min-h-screen">
        <div className="container-forged max-w-3xl">
          <p className="font-mono-label text-[#C8141F] mb-4">Legal</p>
          <h1 className="section-h2 mb-10">Terms of Use</h1>

          <div className="rounded-[20px] bg-[#FFFFFF] border border-[#D2DCF0] p-8 md:p-10 space-y-6 text-sm text-[#3D4F7A] leading-relaxed shadow-sm">
            <p className="font-mono text-xs font-semibold text-[#0B1536]">Last updated: December 2026</p>
            <p>
              This website is operated by {site.contact.address}. By accessing this site, you agree
              to the terms outlined below.
            </p>
            <h2 className="font-display text-2xl text-[#0B1536]">1. Preliminary Estimates</h2>
            <p>
              All information and budget discussions initiated through our website quote form or
              WhatsApp are indicative only and remain subject to formal site survey, soil assessment,
              and written commercial contract.
            </p>
            <h2 className="font-display text-2xl text-[#0B1536]">2. Intellectual Property</h2>
            <p>
              All structural graphics, copy, photography and visual assets published on this domain
              belong to Indograce Projects and may not be republished without permission.
            </p>
            <h2 className="font-display text-2xl text-[#0B1536]">3. Contact</h2>
            <p>
              For legal or project questions, contact{' '}
              <a href={`mailto:${site.contact.email}`} className="text-[#C8141F] font-semibold underline">
                {site.contact.email}
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
