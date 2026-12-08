// app/blog/[slug]/page.tsx
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { posts, getPostBySlug } from '@/content/posts';
import { buildArticleSchema, buildBreadcrumbSchema } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { Button } from '@/components/ui/Button';

type Params = { slug: string };

export async function generateStaticParams(): Promise<Params[]> {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      type: 'article',
      publishedTime: post.publishedAt,
      images: [{ url: post.coverImage }],
    },
    alternates: { canonical: `https://indograce.com/blog/${post.slug}` },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const breadcrumbLd = buildBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Blog', url: '/blog' },
    { name: post.title, url: `/blog/${post.slug}` },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbLd} />
      <JsonLd data={buildArticleSchema(post)} />

      <article className="pt-[calc(var(--header-h)+48px)] pb-24 bg-[#F4F6FC] min-h-screen">
        <div className="container-forged max-w-4xl">
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex items-center gap-2 font-mono text-xs text-[#3D4F7A]">
              <li>
                <Link href="/" className="hover:text-[#0B1536]">Home</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/blog" className="hover:text-[#0B1536]">Blog</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-[#C8141F] font-semibold truncate max-w-[200px]" aria-current="page">
                {post.category}
              </li>
            </ol>
          </nav>

          <div className="flex items-center gap-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#C8141F] mb-4">
            <span>{post.category}</span>
            <span className="text-[#D2DCF0]">·</span>
            <span className="text-[#3D4F7A]">{post.publishedAt}</span>
            <span className="text-[#D2DCF0]">·</span>
            <span className="text-[#3D4F7A]">{post.readTime}</span>
          </div>

          <h1 className="font-display text-4xl md:text-6xl text-[#0B1536] leading-[0.95] mb-8">
            {post.title}
          </h1>

          <div className="relative aspect-[16/9] rounded-[20px] overflow-hidden border border-[#D2DCF0] bg-[#0B1536] mb-10 shadow-md">
            <Image
              src={post.coverImage}
              alt={post.title}
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 896px"
            />
          </div>

          <div className="space-y-6 text-base md:text-lg text-[#3D4F7A] leading-relaxed">
            {post.content.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          <div className="mt-14 rounded-[20px] bg-[#FFFFFF] border border-[#D2DCF0] p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6 shadow-sm">
            <div>
              <p className="font-mono-label text-[#C8141F] mb-2">Need a structural quote?</p>
              <h2 className="font-display text-2xl text-[#0B1536]">
                Speak with our Thonnakkal engineering desk.
              </h2>
            </div>
            <Button href="/contact#quote" variant="primary" size="md" magnetic className="shrink-0">
              Get a Free Quote →
            </Button>
          </div>
        </div>
      </article>
    </>
  );
}
