// app/projects/page.tsx
import type { Metadata } from 'next';
import { getAllProjects } from '@/lib/sanity';
import { buildBreadcrumbSchema } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { ProjectsDirectoryClient } from '@/components/sections/ProjectsDirectoryClient';

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'Featured pre-engineered steel building, auditorium, showroom, turf and home projects delivered by Indograce Projects across Kerala.',
  alternates: { canonical: 'https://indograce.com/projects' },
};

export default async function ProjectsPage() {
  const allProjects = await getAllProjects();

  const breadcrumbLd = buildBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Projects', url: '/projects' },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbLd} />
      <div className="pt-[calc(var(--header-h)+48px)] pb-24 bg-[#F4F6FC] min-h-screen">
        <div className="container-forged">
          <p className="font-mono-label text-[#C8141F] mb-4">Delivered Footprint</p>
          <h1 className="section-h2 mb-6">
            Featured <span className="text-[#E5232E]">Projects</span>
          </h1>
          <p className="text-lg text-[#3D4F7A] max-w-2xl mb-12">
            Explore commercial, industrial, auditorium, hospitality, sports turf and residential steel
            structures built across Trivandrum and Kerala.
          </p>

          <ProjectsDirectoryClient projects={allProjects} />
        </div>
      </div>
    </>
  );
}
