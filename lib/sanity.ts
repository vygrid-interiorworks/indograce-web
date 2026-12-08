// lib/sanity.ts
// Lightweight Sanity GROQ client with automatic fallback to local /content/*.ts data
// when NEXT_PUBLIC_SANITY_PROJECT_ID is not configured.

import { categories, type CategoryItem } from '@/content/categories';
import { projects, type Project } from '@/content/projects';
import { posts, type BlogPost } from '@/content/posts';
import { testimonials, type Testimonial } from '@/content/testimonials';
import { site } from '@/content/site';

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';
const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2024-11-01';

export const isSanityConfigured = Boolean(projectId && !projectId.includes('your_'));

export async function sanityFetch<T>(query: string): Promise<T | null> {
  if (!isSanityConfigured || !projectId) return null;

  try {
    const url = `https://${projectId}.api.sanity.io/v${apiVersion}/data/query/${dataset}?query=${encodeURIComponent(
      query
    )}`;
    const res = await fetch(url, { next: { revalidate: 300 } });
    if (!res.ok) return null;
    const data = (await res.json()) as { result?: T };
    return data.result ?? null;
  } catch {
    return null;
  }
}

export async function getAllCategories(): Promise<CategoryItem[]> {
  const cmsData = await sanityFetch<CategoryItem[]>(
    `*[_type == "category"] | order(number asc){
      number, title, "slug": slug.current, subcategories, shortDesc, longDesc,
      "previewImage": previewImage.asset->url, keywords
    }`
  );
  return cmsData && cmsData.length > 0 ? cmsData : categories;
}

export async function getAllProjects(): Promise<Project[]> {
  const cmsData = await sanityFetch<Project[]>(
    `*[_type == "project"] | order(_createdAt desc){
      title, "slug": slug.current, location, buildingType,
      "categorySlug": category->slug.current,
      size, span, duration, client,
      "coverImage": coverImage.asset->url,
      "images": images[].asset->url,
      altText, description, highlights, featured
    }`
  );
  return cmsData && cmsData.length > 0 ? cmsData : projects;
}

export async function getAllPosts(): Promise<BlogPost[]> {
  const cmsData = await sanityFetch<BlogPost[]>(
    `*[_type == "post"] | order(publishedAt desc){
      title, "slug": slug.current, category, publishedAt, readTime, excerpt,
      "coverImage": coverImage.asset->url, content
    }`
  );
  return cmsData && cmsData.length > 0 ? cmsData : posts;
}

export async function getAllTestimonials(): Promise<Testimonial[]> {
  const cmsData = await sanityFetch<Testimonial[]>(
    `*[_type == "testimonial"]{
      "id": _id, quote, author, role, company, "projectSlug": project->slug.current
    }`
  );
  return cmsData && cmsData.length > 0 ? cmsData : testimonials;
}

export function getSiteSettings() {
  return site;
}

