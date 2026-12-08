// app/blog/page.tsx
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { getAllPosts } from '@/lib/sanity';
import { buildBreadcrumbSchema } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';

export const metadata: Metadata = {
  title: 'Blog',
  description:
    'Pre-engineered steel building guides, Kerala roofing engineering notes and PEB home insights from Indograce Projects.',
  alternates: { canonical: 'https://indograce.com/blog' },
};

export default async function BlogPage() {
  const posts = await getAllPosts();

  const breadcrumbLd = buildBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Blog', url: '/blog' },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbLd} />
      <div className="pt-[calc(var(--header-h)+48px)] pb-24 bg-[#F4F6FC] min-h-screen">
        <div className="container-forged">
          <p className="font-mono-label text-[#C8141F] mb-4">Field Notes &amp; Engineering</p>
          <h1 className="section-h2 mb-6">
            Indograce <span className="text-[#E5232E]">Blog</span>
          </h1>
          <p className="text-lg text-[#3D4F7A] max-w-2xl mb-14">
            Practical engineering notes on pre-engineered steel construction, roofing systems and
            turnkey projects across Kerala.
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            {posts.map((post) => (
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
                    <h2 className="font-display text-2xl text-[#0B1536] group-hover:text-[#E5232E] transition-colors mb-3 leading-tight">
                      {post.title}
                    </h2>
                    <p className="text-sm text-[#3D4F7A] leading-relaxed">{post.excerpt}</p>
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
    </>
  );
}
