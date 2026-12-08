// app/services/[slug]/page.tsx
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { categories, getCategoryBySlug } from '@/content/categories';
import { getAllProjects } from '@/lib/sanity';
import { buildBreadcrumbSchema } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { CategoryDetailClient } from '@/components/sections/CategoryDetailClient';

type Params = { slug: string };

export async function generateStaticParams(): Promise<Params[]> {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const service = getCategoryBySlug(slug);
  if (!service) return {};
  return {
    title: service.title,
    description: service.shortDesc,
    keywords: service.keywords,
    alternates: { canonical: `https://indograce.com/services/${service.slug}` },
  };
}

export default async function ServiceDetailPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const service = getCategoryBySlug(slug);
  if (!service) notFound();

  const allProjects = await getAllProjects();
  const matchingProjects = allProjects.filter((p) => p.categorySlug === service.slug);

  const breadcrumbLd = buildBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Services', url: '/services' },
    { name: service.title, url: `/services/${service.slug}` },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbLd} />
      <div className="pt-[calc(var(--header-h)+40px)] pb-24 bg-[#F4F6FC] min-h-screen">
        {/* Hero Banner */}
        <section className="relative pb-12 mb-12 border-b border-[#D2DCF0] overflow-hidden">
          <div className="absolute inset-0 forged-grid pointer-events-none" aria-hidden="true" />
          <div className="container-forged relative z-10">
            <nav aria-label="Breadcrumb" className="mb-8">
              <ol className="flex items-center gap-2 font-mono text-xs text-[#3D4F7A]">
                <li>
                  <Link href="/" className="hover:text-[#0B1536]">Home</Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link href="/services" className="hover:text-[#0B1536]">Services</Link>
                </li>
                <li aria-hidden="true">/</li>
                <li className="text-[#C8141F] font-semibold" aria-current="page">{service.title}</li>
              </ol>
            </nav>

            <p className="font-mono-label text-[#C8141F] mb-4">Service {service.number}</p>
            <h1 className="section-h2 mb-6">{service.title}</h1>
            <p className="text-lg text-[#3D4F7A] max-w-2xl leading-relaxed">{service.longDesc}</p>
          </div>
        </section>

        <CategoryDetailClient category={service} matchingProjects={matchingProjects} />
      </div>
    </>
  );
}

