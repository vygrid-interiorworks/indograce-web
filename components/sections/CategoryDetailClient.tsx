'use client';
// components/sections/CategoryDetailClient.tsx
import { useState } from 'react';
import Link from 'next/link';
import type { CategoryItem } from '@/content/categories';
import type { Project } from '@/content/projects';
import { LightboxGallery, type GalleryImage } from '@/components/ui/LightboxGallery';
import { QuoteForm } from '@/components/forms/QuoteForm';

export function CategoryDetailClient({
  category,
  matchingProjects,
}: {
  category: CategoryItem;
  matchingProjects: Project[];
}) {
  const [selectedSub, setSelectedSub] = useState<string>('ALL');

  const galleryItems: GalleryImage[] = [];

  if (matchingProjects.length > 0) {
    matchingProjects.forEach((p) => {
      galleryItems.push({
        src: p.coverImage,
        alt: p.altText,
        caption: p.title,
        tag: p.buildingType,
      });
      p.images.forEach((img, idx) => {
        galleryItems.push({
          src: img,
          alt: `${p.title} detail ${idx + 1}`,
          caption: `${p.title} — ${p.location}`,
          tag: p.highlights[idx] ?? p.buildingType,
        });
      });
    });
  } else {
    category.subcategories.forEach((sub) => {
      galleryItems.push({
        src: category.previewImage,
        alt: `${sub} — ${category.title} by Indograce Projects`,
        caption: sub,
        tag: category.title,
      });
    });
  }

  const filteredGallery =
    selectedSub === 'ALL'
      ? galleryItems
      : galleryItems.filter(
          (item) =>
            item.caption?.toLowerCase().includes(selectedSub.toLowerCase()) ||
            item.tag?.toLowerCase().includes(selectedSub.toLowerCase()) ||
            item.alt.toLowerCase().includes(selectedSub.toLowerCase())
        );

  const displayGallery = filteredGallery.length > 0 ? filteredGallery : galleryItems;

  return (
    <div className="container-forged">
      {/* Service scope filter chip bar */}
      <div className="flex flex-wrap items-center gap-2.5 mb-12" role="tablist" aria-label="Filter by service scope">
        <button
          type="button"
          role="tab"
          aria-selected={selectedSub === 'ALL'}
          onClick={() => setSelectedSub('ALL')}
          className={`px-4 py-2 rounded-full font-mono text-xs uppercase tracking-wider border transition-all cursor-pointer ${
            selectedSub === 'ALL'
              ? 'bg-[#E5232E] border-[#E5232E] text-white shadow-[0_8px_24px_rgba(229,35,46,0.35)]'
              : 'bg-[#FFFFFF] border-[#D2DCF0] text-[#3D4F7A] hover:border-[#8CA1CC] hover:text-[#0B1536]'
          }`}
        >
          All {category.title}
        </button>

        {category.subcategories.map((sub) => (
          <button
            key={sub}
            type="button"
            role="tab"
            aria-selected={selectedSub === sub}
            onClick={() => setSelectedSub(sub)}
            className={`px-4 py-2 rounded-full font-mono text-xs uppercase tracking-wider border transition-all cursor-pointer ${
              selectedSub === sub
                ? 'bg-[#E5232E] border-[#E5232E] text-white shadow-[0_8px_24px_rgba(229,35,46,0.35)]'
                : 'bg-[#FFFFFF] border-[#D2DCF0] text-[#3D4F7A] hover:border-[#8CA1CC] hover:text-[#0B1536]'
            }`}
          >
            {sub}
          </button>
        ))}
      </div>

      {/* Main Content + Sticky Side Quote Card */}
      <div className="grid lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-8 space-y-12">
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-display text-2xl md:text-3xl text-[#0B1536]">
                Project &amp; Structural Gallery
              </h2>
              <span className="font-mono text-xs text-[#3D4F7A]">CLICK ANY PHOTO TO ZOOM</span>
            </div>
            <LightboxGallery images={displayGallery} columns={2} />
          </div>

          {matchingProjects.length > 0 && (
            <div>
              <h2 className="font-display text-2xl md:text-3xl text-[#0B1536] mb-6">
                Delivered Case Studies
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {matchingProjects.map((p) => (
                  <Link
                    key={p.slug}
                    href={`/projects/${p.slug}`}
                    className="group p-6 rounded-[20px] bg-[#FFFFFF] border border-[#D2DCF0] hover:border-[#8CA1CC] transition-colors shadow-sm"
                  >
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C8141F] mb-1">
                      {p.location}
                    </p>
                    <h3 className="font-display text-xl text-[#0B1536] group-hover:text-[#E5232E] transition-colors mb-2">
                      {p.title}
                    </h3>
                    <p className="text-xs text-[#3D4F7A] line-clamp-2 mb-4">{p.description}</p>
                    <span className="font-mono text-xs font-semibold uppercase text-[#C8141F]">
                      View specs →
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Sticky Side Quote Card */}
        <aside className="lg:col-span-4 lg:sticky lg:top-24 rounded-[20px] bg-[#FFFFFF] border border-[#D2DCF0] shadow-[0_14px_40px_rgba(11,21,54,0.06)] p-6 md:p-7">
          <p className="font-mono-label text-[#C8141F] mb-2">Fast Estimate</p>
          <h2 className="font-display text-2xl text-[#0B1536] mb-2">
            Request a quote for {category.title}
          </h2>
          <p className="text-xs text-[#3D4F7A] mb-6">
            Designed, fabricated &amp; erected from Thonnakkal, Trivandrum.
          </p>
          <QuoteForm compact defaultCategory={category.slug} />
        </aside>
      </div>
    </div>
  );
}
