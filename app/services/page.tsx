// app/services/page.tsx
import type { Metadata } from 'next';
import Link from 'next/link';
import { categories } from '@/content/categories';
import { buildBreadcrumbSchema } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Explore all 12 pre-engineered steel building, roofing, car porch and interior services by Indograce Projects in Trivandrum, Kerala.',
  alternates: { canonical: 'https://indograce.com/services' },
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'Services', url: '/services' }])} />
      <div className="pt-[calc(var(--header-h)+48px)] pb-24 bg-[#F4F6FC] min-h-screen">
        <div className="container-forged">
          <p className="font-mono-label text-[#C8141F] mb-4">12 Steel Services</p>
          <h1 className="section-h2 mb-6">
            Build Anything <span className="text-[#E5232E]">in Steel</span>
          </h1>
          <p className="text-[#3D4F7A] max-w-2xl mb-14">
            Every structure is engineered to IS 800:2007, fabricated in-house at Thonnakkal,
            Trivandrum, and erected by our certified teams across Kerala.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group rounded-[20px] bg-[#FFFFFF] border border-[#D2DCF0] hover:border-[#8CA1CC] p-7 transition-all shadow-[0_8px_28px_rgba(11,21,54,0.04)]"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-xs font-semibold text-[#C8141F]">{service.number}</span>
                  <span className="text-[#E5232E] group-hover:translate-x-1 transition-transform">→</span>
                </div>
                <h2 className="font-display text-2xl text-[#0B1536] group-hover:text-[#E5232E] transition-colors mb-2">
                  {service.title}
                </h2>
                <p className="text-sm text-[#3D4F7A] mb-4 leading-relaxed">{service.shortDesc}</p>
                <div className="flex flex-wrap gap-1.5">
                  {service.subcategories.map((sub) => (
                    <span
                      key={sub}
                      className="px-2.5 py-1 rounded-full text-[11px] bg-[#F4F6FC] border border-[#D2DCF0] text-[#3D4F7A]"
                    >
                      {sub}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

