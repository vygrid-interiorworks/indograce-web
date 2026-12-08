'use client';
// components/sections/ProjectsDirectoryClient.tsx
import { useState, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import type { Project } from '@/content/projects';
import { categories } from '@/content/categories';

export function ProjectsDirectoryClient({ projects }: { projects: Project[] }) {
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [locationFilter, setLocationFilter] = useState('ALL');

  const locations = useMemo(() => {
    const set = new Set(projects.map((p) => p.location));
    return ['ALL', ...Array.from(set)];
  }, [projects]);

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      const matchesCat = categoryFilter === 'ALL' || p.categorySlug === categoryFilter;
      const matchesLoc = locationFilter === 'ALL' || p.location === locationFilter;
      const q = search.trim().toLowerCase();
      const matchesSearch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.buildingType.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q);
      return matchesCat && matchesLoc && matchesSearch;
    });
  }, [projects, categoryFilter, locationFilter, search]);

  return (
    <div className="space-y-10">
      {/* Filter Controls Bar */}
      <div className="grid md:grid-cols-12 gap-4 p-5 rounded-[20px] bg-[#FFFFFF] border border-[#D2DCF0] shadow-sm">
        <div className="md:col-span-5">
          <label htmlFor="project-search" className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#3D4F7A] mb-1.5">
            Search Projects
          </label>
          <input
            id="project-search"
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, city or building type…"
            className="w-full px-4 py-2.5 rounded-xl bg-[#F4F6FC] border border-[#D2DCF0] text-sm text-[#0B1536] placeholder:text-[#3D4F7A]/60 focus:outline-none focus:border-[#E5232E]"
          />
        </div>

        <div className="md:col-span-4">
          <label htmlFor="project-category-filter" className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#3D4F7A] mb-1.5">
            Service
          </label>
          <select
            id="project-category-filter"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl bg-[#F4F6FC] border border-[#D2DCF0] text-sm text-[#0B1536] focus:outline-none focus:border-[#E5232E] cursor-pointer"
          >
            <option value="ALL">All Services</option>
            {categories.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.title}
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-3">
          <label htmlFor="project-location-filter" className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#3D4F7A] mb-1.5">
            Location
          </label>
          <select
            id="project-location-filter"
            value={locationFilter}
            onChange={(e) => setLocationFilter(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl bg-[#F4F6FC] border border-[#D2DCF0] text-sm text-[#0B1536] focus:outline-none focus:border-[#E5232E] cursor-pointer"
          >
            {locations.map((loc) => (
              <option key={loc} value={loc}>
                {loc === 'ALL' ? 'All Locations' : loc}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Results Grid */}
      {filtered.length > 0 ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="group relative h-[380px] rounded-[20px] overflow-hidden bg-[#0B1536] border border-[#D2DCF0] hover:border-[#E5232E] transition-colors shadow-[0_12px_32px_rgba(11,21,54,0.1)]"
            >
              <Image
                src={project.coverImage}
                alt={project.altText}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'radial-gradient(circle at 80% 15%, rgba(229,35,46,0.22) 0%, rgba(11,21,54,0.2) 45%, rgba(11,21,54,0.94) 92%)',
                }}
                aria-hidden="true"
              />
              <span
                aria-hidden="true"
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#E5232E] text-white flex items-center justify-center font-mono text-sm opacity-0 group-hover:opacity-100 transition-opacity"
              >
                →
              </span>

              <div className="absolute inset-x-0 bottom-0 p-6 z-10">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#FF4B55] mb-2">
                  {project.buildingType}
                </p>
                <h2 className="font-display text-[26px] text-[#F4F6FC] leading-tight mb-1">
                  {project.title}
                </h2>
                <p className="text-xs text-[#9FB0D4]">{project.location}</p>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="rounded-[20px] bg-[#FFFFFF] border border-[#D2DCF0] p-12 text-center">
          <p className="font-display text-2xl text-[#0B1536] mb-2">No matching projects found</p>
          <p className="text-sm text-[#3D4F7A] mb-6">
            Try clearing your search or selecting another building service.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearch('');
              setCategoryFilter('ALL');
              setLocationFilter('ALL');
            }}
            className="px-6 py-2.5 rounded-full bg-[#E5232E] text-white text-sm font-semibold hover:bg-[#C8141F] cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
}
