// lib/seo.ts
// Schema.org JSON-LD helpers for BreadcrumbList, LocalBusiness, FAQPage, Article, and CreativeWork

import { site } from '@/content/site';
import type { Faq } from '@/content/faqs';
import type { Project } from '@/content/projects';
import type { BlogPost } from '@/content/posts';

export function buildBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url.startsWith('http') ? item.url : `${site.url}${item.url}`,
    })),
  };
}

export function buildLocalBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': ['GeneralContractor', 'LocalBusiness'],
    name: site.name,
    description: site.description,
    url: site.url,
    telephone: '+919744718000',
    email: site.contact.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: '16th Milestone, Thonnakkal',
      addressLocality: 'Trivandrum',
      addressRegion: 'Kerala',
      postalCode: '695317',
      addressCountry: 'IN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 8.641, // [CLIENT TO CONFIRM: exact GPS coordinates for Thonnakkal facility]
      longitude: 76.857,
    },
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '08:00',
      closes: '20:00',
    },
    sameAs: [
      site.social.facebook,
      site.social.instagram,
      site.social.pinterest,
      site.social.youtube,
    ],
  };
}

export function buildFaqSchema(faqList: Faq[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqList.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.answer,
      },
    })),
  };
}

export function buildProjectSchema(project: Project) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: project.title,
    description: project.description,
    image: `${site.url}${project.coverImage}`,
    url: `${site.url}/projects/${project.slug}`,
    creator: {
      '@type': 'Organization',
      name: site.name,
    },
    locationCreated: {
      '@type': 'Place',
      name: project.location,
    },
  };
}

export function buildArticleSchema(post: BlogPost) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.excerpt,
    image: `${site.url}${post.coverImage}`,
    datePublished: post.publishedAt,
    author: {
      '@type': 'Organization',
      name: site.name,
    },
    publisher: {
      '@type': 'Organization',
      name: site.name,
      url: site.url,
    },
  };
}

