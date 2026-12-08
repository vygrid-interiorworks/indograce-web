// app/contact/page.tsx
import type { Metadata } from 'next';
import { site } from '@/content/site';
import { QuoteForm } from '@/components/forms/QuoteForm';
import { JsonLd } from '@/components/seo/JsonLd';
import { buildBreadcrumbSchema, buildLocalBusinessSchema } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Contact Indograce Projects in Thonnakkal, Trivandrum — call +91 97447 18000, WhatsApp +91 93881 25675 or submit your building specs for a free quote.',
  alternates: { canonical: 'https://indograce.com/contact' },
};

export default function ContactPage() {
  const breadcrumbLd = buildBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Contact', url: '/contact' },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbLd} />
      <JsonLd data={buildLocalBusinessSchema()} />

      <div className="pt-[calc(var(--header-h)+48px)] pb-24 bg-[#F4F6FC] min-h-screen">
        <div className="container-forged">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            {/* Left: Contact Information & Location Map Card */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <p className="font-mono-label text-[#C8141F] mb-4">Get in Touch</p>
                <h1 className="section-h2 mb-5">
                  Let&rsquo;s Talk <span className="text-[#E5232E]">Steel.</span>
                </h1>
                <p className="text-base text-[#3D4F7A] leading-relaxed">
                  We respond to all quote enquiries within one business day. For immediate site
                  visits or technical specifications, call or WhatsApp our Trivandrum desk.
                </p>
              </div>

              <div className="space-y-4">
                {[
                  {
                    num: '01',
                    label: 'Phone',
                    value: site.contact.phone,
                    href: site.contact.phoneHref,
                  },
                  {
                    num: '02',
                    label: 'WhatsApp',
                    value: site.contact.whatsapp,
                    href: site.contact.whatsappUrl,
                    external: true,
                  },
                  {
                    num: '03',
                    label: 'Email',
                    value: site.contact.email,
                    href: `mailto:${site.contact.email}`,
                  },
                  {
                    num: '04',
                    label: 'Address',
                    value: site.contact.address,
                    href: site.contact.mapUrl,
                    external: true,
                  },
                  {
                    num: '05',
                    label: 'Business Hours',
                    value: site.hours.display,
                  },
                ].map((item) => (
                  <div
                    key={item.num}
                    className="p-5 rounded-[20px] bg-[#FFFFFF] border border-[#D2DCF0] flex items-start gap-4 shadow-sm"
                  >
                    <span className="font-mono text-xs font-semibold text-[#C8141F] pt-0.5 shrink-0">
                      {item.num}
                    </span>
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#3D4F7A] mb-1">
                        {item.label}
                      </p>
                      {item.href ? (
                        <a
                          href={item.href}
                          target={item.external ? '_blank' : undefined}
                          rel={item.external ? 'noopener noreferrer' : undefined}
                          className="text-sm font-semibold text-[#0B1536] hover:text-[#E5232E] transition-colors"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-sm font-semibold text-[#0B1536]">{item.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Location Map Card */}
              <div className="rounded-[20px] bg-[#FFFFFF] border border-[#D2DCF0] p-6 shadow-sm">
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#C8141F]">
                    Thonnakkal Facility
                  </span>
                  <a
                    href={site.contact.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-xs uppercase tracking-wider text-[#3D4F7A] hover:text-[#E5232E]"
                  >
                    Open in Google Maps →
                  </a>
                </div>
                <div className="relative h-44 rounded-xl bg-[#0B1536] border border-[#1F2B52] forged-grid-dark flex flex-col items-center justify-center p-4 text-center">
                  <span className="w-3.5 h-3.5 rounded-full bg-[#E5232E] shadow-[0_0_20px_rgba(229,35,46,0.9)] mb-3" />
                  <p className="font-display text-lg text-[#F4F6FC]">Indograce Projects</p>
                  <p className="text-xs text-[#9FB0D4] mt-1">
                    16th Milestone, Thonnakkal, Trivandrum, Kerala 695317
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Quote Form */}
            <div
              id="quote"
              className="lg:col-span-7 rounded-[20px] bg-[#FFFFFF] border border-[#D2DCF0] shadow-[0_20px_60px_rgba(11,21,54,0.06)] p-7 sm:p-10"
            >
              <p className="font-mono-label text-[#C8141F] mb-3">Free Quote</p>
              <h2 className="font-display text-3xl md:text-4xl text-[#0B1536] mb-2">
                Request a Steel Building Estimate
              </h2>
              <p className="text-sm text-[#3D4F7A] mb-8">
                Complete the form below to receive an engineering quotation or continue directly on
                WhatsApp.
              </p>
              <QuoteForm />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
