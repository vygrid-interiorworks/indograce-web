// app/privacy/page.tsx
import type { Metadata } from 'next';
import { site } from '@/content/site';
import { buildBreadcrumbSchema } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Privacy policy for Indograce Projects — how we collect, use and protect quote enquiry information.',
  alternates: { canonical: 'https://indograce.com/privacy' },
};

export default function PrivacyPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'Privacy', url: '/privacy' }])} />
      <div className="pt-[calc(var(--header-h)+48px)] pb-24 bg-[#F4F6FC] min-h-screen">
        <div className="container-forged max-w-3xl">
          <p className="font-mono-label text-[#C8141F] mb-4">Legal</p>
          <h1 className="section-h2 mb-10">Privacy Policy</h1>

          <div className="rounded-[20px] bg-[#FFFFFF] border border-[#D2DCF0] p-8 md:p-10 space-y-6 text-sm text-[#3D4F7A] leading-relaxed shadow-sm">
            <p className="font-mono text-xs font-semibold text-[#0B1536]">Last updated: December 2026</p>
            <h2 className="font-display text-2xl text-[#0B1536]">1. Information We Collect</h2>
            <p>
              When you submit a quote enquiry on indograce.com, we collect your name, phone number,
              optional email address, selected building service, project location, approximate size
              or budget, and any project notes you submit. We do not offer user accounts, carts, or
              collect online payments.
            </p>
            <h2 className="font-display text-2xl text-[#0B1536]">2. How We Use Your Data</h2>
            <p>
              Submitted information is used strictly to prepare your pre-engineered building or
              roofing estimate and coordinate site visits with our Thonnakkal, Trivandrum team. We do
              not sell or share your contact details with unrelated third-party marketers.
            </p>
            <h2 className="font-display text-2xl text-[#0B1536]">3. Retention &amp; Security</h2>
            <p>
              Enquiry details are retained solely for project follow-up and estimation history. To
              update or remove your contact details, email{' '}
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
