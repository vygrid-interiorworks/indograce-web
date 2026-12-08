'use client';
// components/sections/TestimonialsAndBlog.tsx
import { useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import useEmblaCarousel from 'embla-carousel-react';
import { testimonials } from '@/content/testimonials';
import { posts } from '@/content/posts';

export function TestimonialsAndBlog() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'start' });

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <section
      className="py-20 md:py-28 bg-[#F4F6FC] border-t border-[#D2DCF0]"
      aria-labelledby="testimonials-blog-heading"
    >
      <div className="container-forged space-y-24">
        {/* Testimonials Block */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="font-mono-label text-[#C8141F] mb-3">Client Proof</p>
              <h2 id="testimonials-blog-heading" className="section-h2">
                <span className="text-[#0B1536]">CLIENT </span>
                <span className="text-[#E5232E]">REVIEWS</span>
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={scrollPrev}
                aria-label="Previous testimonial"
                className="w-10 h-10 rounded-full border border-[#D2DCF0] bg-[#FFFFFF] text-[#0B1536] flex items-center justify-center hover:border-[#E5232E] hover:text-[#E5232E] transition-colors cursor-pointer shadow-sm"
              >
                ←
              </button>
              <button
                type="button"
                onClick={scrollNext}
                aria-label="Next testimonial"
                className="w-10 h-10 rounded-full border border-[#D2DCF0] bg-[#FFFFFF] text-[#0B1536] flex items-center justify-center hover:border-[#E5232E] hover:text-[#E5232E] transition-colors cursor-pointer shadow-sm"
              >
                →
              </button>
            </div>
          </div>

          <div ref={emblaRef} className="overflow-hidden cursor-grab active:cursor-grabbing">
            <div className="flex gap-5">
              {testimonials.map((t) => (
                <article
                  key={t.id}
                  className="flex-[0_0_100%] md:flex-[0_0_calc(50%-10px)] lg:flex-[0_0_calc(33.333%-14px)] rounded-[20px] bg-[#FFFFFF] border border-[#D2DCF0] p-7 flex flex-col justify-between shadow-[0_8px_28px_rgba(11,21,54,0.04)]"
                >
                  <div>
                    <span className="inline-block px-3 py-1 rounded-full bg-[#F4F6FC] border border-[#D2DCF0] font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#C8141F] mb-5">
                      {t.company}
                    </span>
                    <p className="text-base text-[#0B1536] leading-relaxed mb-6">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#D2DCF0] flex items-center justify-between text-xs">
                    <div>
                      <p className="font-semibold text-[#0B1536]">{t.author}</p>
                      <p className="text-[#3D4F7A]">{t.role}</p>
                    </div>
                    {t.projectSlug && (
                      <Link
                        href={`/projects/${t.projectSlug}`}
                        className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#C8141F] hover:underline"
                      >
                        Project →
                      </Link>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>

        {/* Blog Preview (3 Latest Articles) */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="font-mono-label text-[#C8141F] mb-3">Field Notes</p>
              <h2 className="section-h2">
                <span className="text-[#0B1536]">FROM THE </span>
                <span className="text-[#E5232E]">BLOG</span>
              </h2>
            </div>

            <Link
              href="/blog"
              className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#C8141F] hover:underline underline-offset-4"
            >
              READ ALL ARTICLES →
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {posts.slice(0, 3).map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group rounded-[20px] bg-[#FFFFFF] border border-[#D2DCF0] hover:border-[#8CA1CC] overflow-hidden flex flex-col transition-all shadow-[0_8px_28px_rgba(11,21,54,0.04)]"
              >
                <div className="relative aspect-[16/10] bg-[#0B1536] overflow-hidden">
                  <Image
                    src={post.coverImage}
                    alt={post.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1536]/60 via-transparent to-transparent" />
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#C8141F] mb-3">
                      <span>{post.category}</span>
                      <span className="text-[#D2DCF0]">·</span>
                      <span className="text-[#3D4F7A]">{post.readTime}</span>
                    </div>
                    <h3 className="font-display text-xl text-[#0B1536] group-hover:text-[#E5232E] transition-colors mb-3 leading-tight">
                      {post.title}
                    </h3>
                    <p className="text-sm text-[#3D4F7A] line-clamp-2 leading-relaxed">
                      {post.excerpt}
                    </p>
                  </div>

                  <span className="mt-5 inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#C8141F]">
                    Read article →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
