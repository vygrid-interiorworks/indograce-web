'use client';
// components/ui/LightboxGallery.tsx
import { useEffect, useState } from 'react';
import Image from 'next/image';

export type GalleryImage = {
  src: string;
  alt: string;
  caption?: string;
  tag?: string;
};

export function LightboxGallery({
  images,
  columns = 3,
}: {
  images: GalleryImage[];
  columns?: 2 | 3;
}) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') setActiveIndex((i) => (i === null ? 0 : (i + 1) % images.length));
      if (e.key === 'ArrowLeft')
        setActiveIndex((i) => (i === null ? 0 : (i - 1 + images.length) % images.length));
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [activeIndex, images.length]);

  const gridCols =
    columns === 2 ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3';

  return (
    <>
      <div className={`grid ${gridCols} gap-4`}>
        {images.map((img, idx) => (
          <button
            key={`${img.src}-${idx}`}
            type="button"
            onClick={() => setActiveIndex(idx)}
            className="group relative aspect-[4/3] rounded-[20px] overflow-hidden border border-[#D2DCF0] bg-[#0B1536] hover:border-[#E5232E] transition-colors text-left cursor-zoom-in shadow-sm"
            aria-label={`Open full view of ${img.alt}`}
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B1536]/85 via-transparent to-transparent opacity-80" />
            {img.tag && (
              <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#0B1536]/85 border border-[#1F2B52] font-mono text-[10px] uppercase tracking-wider text-[#FF4B55]">
                {img.tag}
              </span>
            )}
            {img.caption && (
              <span className="absolute bottom-3 left-4 right-4 font-display text-lg text-[#F4F6FC]">
                {img.caption}
              </span>
            )}
          </button>
        ))}
      </div>

      {activeIndex !== null && images[activeIndex] && (
        <div
          className="fixed inset-0 z-[100] bg-[#0B1536]/95 backdrop-blur-xl flex flex-col items-center justify-center p-4 md:p-10"
          role="dialog"
          aria-modal="true"
          aria-label="Image lightbox viewer"
        >
          <div className="w-full max-w-5xl flex items-center justify-between mb-4">
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#9FB0D4]">
              {activeIndex + 1} / {images.length} — {images[activeIndex].caption ?? images[activeIndex].alt}
            </span>
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close lightbox"
              className="w-10 h-10 rounded-full border border-[#34447A] bg-[#142252] text-[#F4F6FC] hover:border-[#FF4B55] hover:text-[#FF4B55] flex items-center justify-center cursor-pointer"
            >
              ✕
            </button>
          </div>

          <div className="relative w-full max-w-5xl aspect-[16/10] rounded-[20px] overflow-hidden border border-[#1F2B52] bg-[#070B18]">
            <Image
              src={images[activeIndex].src}
              alt={images[activeIndex].alt}
              fill
              className="object-contain"
              sizes="100vw"
              priority
            />
          </div>

          {images.length > 1 && (
            <div className="mt-5 flex items-center gap-4">
              <button
                type="button"
                onClick={() => setActiveIndex((activeIndex - 1 + images.length) % images.length)}
                className="px-5 py-2.5 rounded-full border border-[#34447A] bg-[#142252] text-[#F4F6FC] hover:border-[#FF4B55] hover:text-[#FF4B55] font-mono text-xs uppercase tracking-wider cursor-pointer"
              >
                ← Prev
              </button>
              <button
                type="button"
                onClick={() => setActiveIndex((activeIndex + 1) % images.length)}
                className="px-5 py-2.5 rounded-full border border-[#34447A] bg-[#142252] text-[#F4F6FC] hover:border-[#FF4B55] hover:text-[#FF4B55] font-mono text-xs uppercase tracking-wider cursor-pointer"
              >
                Next →
              </button>
            </div>
          )}
        </div>
      )}
    </>
  );
}
