// app/projects/[slug]/page.tsx
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { projects, getProjectBySlug } from '@/content/projects';
import { getCategoryBySlug } from '@/content/categories';
import { buildBreadcrumbSchema, buildProjectSchema } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { LightboxGallery, type GalleryImage } from '@/components/ui/LightboxGallery';
import { QuoteForm } from '@/components/forms/QuoteForm';

type Params = { slug: string };

export async function generateStaticParams(): Promise<Params[]> {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.description,
    openGraph: {
      images: [{ url: project.coverImage, alt: project.altText }],
    },
    alternates: { canonical: `https://indograce.com/projects/${project.slug}` },
  };
}

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const category = getCategoryBySlug(project.categorySlug);
  const relatedProjects = projects
    .filter((p) => p.slug !== project.slug)
    .slice(0, 3);

  const galleryImages: GalleryImage[] = [
    { src: project.coverImage, alt: project.altText, caption: project.title, tag: 'Primary View' },
    ...project.images.map((img, i) => ({
      src: img,
      alt: `${project.title} — angle ${i + 1}`,
      caption: `${project.title} · Angle ${i + 1}`,
      tag: project.highlights[i] ?? project.buildingType,
    })),
  ];

  const breadcrumbLd = buildBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Projects', url: '/projects' },
    { name: project.title, url: `/projects/${project.slug}` },
  ]);

  const projectLd = buildProjectSchema(project);

  return (
    <>
      <JsonLd data={breadcrumbLd} />
      <JsonLd data={projectLd} />

      <div className="pt-[calc(var(--header-h)+40px)] pb-24 bg-[#F4F6FC] min-h-screen">
        {/* Header */}
        <section className="pb-12 border-b border-[#D2DCF0]">
          <div className="container-forged">
            <nav aria-label="Breadcrumb" className="mb-8">
              <ol className="flex items-center gap-2 font-mono text-xs text-[#3D4F7A]">
                <li>
                  <Link href="/" className="hover:text-[#0B1536]">Home</Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link href="/projects" className="hover:text-[#0B1536]">Projects</Link>
                </li>
                <li aria-hidden="true">/</li>
                <li className="text-[#C8141F] font-semibold" aria-current="page">{project.title}</li>
              </ol>
            </nav>

            <p className="font-mono-label text-[#C8141F] mb-3">{project.buildingType}</p>
            <h1 className="section-h2 mb-4">{project.title}</h1>
            <p className="text-lg text-[#3D4F7A]">{project.location}</p>
          </div>
        </section>

        {/* Full-Width Gallery with Lightbox */}
        <section className="py-12 border-b border-[#D2DCF0]">
          <div className="container-forged">
            <LightboxGallery images={galleryImages} columns={2} />
          </div>
        </section>

        {/* Specs + Description + Quote Form */}
        <section className="py-16 border-b border-[#D2DCF0]">
          <div className="container-forged grid lg:grid-cols-12 gap-12">
            {/* Left: Description & Spec Table */}
            <div className="lg:col-span-7 space-y-10">
              <div>
                <p className="font-mono-label text-[#C8141F] mb-3">Project Overview</p>
                <p className="text-base md:text-lg text-[#0B1536] leading-relaxed mb-6">
                  {project.description}
                </p>

                <ul className="flex flex-wrap gap-2.5">
                  {project.highlights.map((h) => (
                    <li
                      key={h}
                      className="px-4 py-2 rounded-full bg-[#FFFFFF] border border-[#D2DCF0] font-mono text-xs text-[#3D4F7A]"
                    >
                      ✦ {h}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-[20px] bg-[#FFFFFF] border border-[#D2DCF0] p-7 shadow-sm">
                <p className="font-mono-label text-[#C8141F] mb-5">Technical Specifications</p>
                <dl className="divide-y divide-[#D2DCF0] text-sm">
                  {[
                    ['Type', project.buildingType],
                    ['Location', project.location],
                    ['Clear Span', project.span ?? '[CLIENT TO CONFIRM]'],
                    ['Built-Up Area', project.size ?? '[CLIENT TO CONFIRM]'],
                    ['Duration', project.duration ?? '[CLIENT TO CONFIRM]'],
                    ['Client', project.client ?? '[CLIENT TO CONFIRM]'],
                  ].map(([label, val]) => (
                    <div key={label} className="py-3.5 flex items-center justify-between gap-4">
                      <dt className="font-mono text-xs uppercase tracking-wider text-[#3D4F7A]">{label}</dt>
                      <dd className="font-semibold text-[#0B1536] text-right">{val}</dd>
                    </div>
                  ))}
                </dl>

                {category && (
                  <div className="mt-6 pt-4 border-t border-[#D2DCF0]">
                    <Link
                      href={`/services/${category.slug}`}
                      className="font-mono text-xs font-semibold uppercase tracking-wider text-[#C8141F] hover:underline"
                    >
                      Explore {category.title} service →
                    </Link>
                  </div>
                )}
              </div>
            </div>

            {/* Right: Request Similar Quote */}
            <div className="lg:col-span-5">
              <div className="rounded-[20px] bg-[#FFFFFF] border border-[#D2DCF0] p-7 shadow-[0_14px_40px_rgba(11,21,54,0.06)]">
                <p className="font-mono-label text-[#C8141F] mb-2">Estimate</p>
                <h2 className="font-display text-2xl md:text-3xl text-[#0B1536] mb-2">
                  Request a similar quote
                </h2>
                <p className="text-xs text-[#3D4F7A] mb-6">
                  Interested in a {project.buildingType.toLowerCase()} like {project.title}? Share your
                  location &amp; dimensions.
                </p>
                <QuoteForm compact defaultCategory={project.categorySlug} />
              </div>
            </div>
          </div>
        </section>

        {/* Related Projects */}
        <section className="pt-16">
          <div className="container-forged">
            <div className="flex items-center justify-between mb-8">
              <h2 className="font-display text-3xl text-[#0B1536]">Related Projects</h2>
              <Link href="/projects" className="font-mono text-xs font-semibold uppercase text-[#C8141F] hover:underline">
                All projects →
              </Link>
            </div>

            <div className="grid sm:grid-cols-3 gap-6">
              {relatedProjects.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/projects/${rel.slug}`}
                  className="group relative h-[280px] rounded-[20px] overflow-hidden bg-[#0B1536] border border-[#D2DCF0] hover:border-[#E5232E] shadow-sm"
                >
                  <Image
                    src={rel.coverImage}
                    alt={rel.altText}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 640px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1536] via-[#0B1536]/45 to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[#FF4B55] mb-1">
                      {rel.buildingType}
                    </p>
                    <h3 className="font-display text-xl text-[#F4F6FC]">{rel.title}</h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
