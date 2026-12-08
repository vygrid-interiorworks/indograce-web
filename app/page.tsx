// app/page.tsx — Complete Forged Steel Homepage
import type { Metadata } from 'next';
import { HeroSection } from '@/components/hero/HeroSection';
import { MarqueeBand } from '@/components/sections/MarqueeBand';
import { CategoriesEditorial } from '@/components/sections/CategoriesEditorial';
import { FeaturedProjects } from '@/components/sections/FeaturedProjects';
import { WhyIndograce } from '@/components/sections/WhyIndograce';
import { ProcessPinnedScene } from '@/components/sections/ProcessPinnedScene';
import { TestimonialsAndBlog } from '@/components/sections/TestimonialsAndBlog';
import { CTABuildSection } from '@/components/sections/CTABuildSection';
import { JsonLd } from '@/components/seo/JsonLd';
import { site } from '@/content/site';

export const metadata: Metadata = {
  title: {
    absolute: 'Indograce Projects — Pre-Engineered Steel Buildings Kerala',
  },
  description:
    'PEB construction company in Trivandrum, Kerala. Pre-engineered steel buildings, steel homes, roofing contractors and customized interiors from Thonnakkal.',
  alternates: { canonical: site.url },
};

const homepageLd = {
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

export default function HomePage() {
  return (
    <>
      <JsonLd data={homepageLd} />

      {/* 4.1 Hero */}
      <HeroSection />

      {/* 4.2 Marquee Band */}
      <MarqueeBand />

      {/* 4.3 Categories Editorial List */}
      <CategoriesEditorial />

      {/* 4.4 Featured Projects */}
      <FeaturedProjects />

      {/* 4.5 Why Indograce */}
      <WhyIndograce />

      {/* 4.6 Process Pinned Scroll Scene */}
      <ProcessPinnedScene />

      {/* 4.7 Testimonials & Blog Preview */}
      <TestimonialsAndBlog />

      {/* 4.8 Full-Bleed Red CTA + Compact Quote Form */}
      <CTABuildSection />
    </>
  );
}
