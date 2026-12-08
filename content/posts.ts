// content/posts.ts
// Fallback blog posts when Sanity CMS is not configured

export type BlogPost = {
  slug: string;
  title: string;
  category: string;
  publishedAt: string;
  readTime: string;
  excerpt: string;
  coverImage: string;
  content: string[];
};

export const posts: BlogPost[] = [
  {
    slug: 'peb-vs-rcc-construction-kerala',
    title: 'PEB vs Conventional RCC Construction in Kerala: What Commercial Builders Need to Know',
    category: 'Engineering',
    publishedAt: '2026-11-10',
    readTime: '4 min read',
    excerpt:
      'How pre-engineered steel portal frames compare with cast-in-situ concrete on clear spans, foundation loads and monsoon timelines.',
    coverImage: '/images/projects/peb-industrial-warehouse/cover.jpg',
    content: [
      'Pre-engineered buildings (PEBs) separate structural fabrication from site civil works. While pedestal foundations are cured on site, primary columns, tapered rafters and purlins are fabricated under factory quality control in Thonnakkal, Trivandrum.',
      'Because structural steel achieves a dramatically higher strength-to-weight ratio than reinforced cement concrete, dead loads on soil are reduced—an essential advantage across Kerala coastal and laterite terrain.',
      'For showrooms, warehouses, mini auditoriums and sports turfs, bolted steel portal frames deliver wide column-free interiors and clean expandability as business requirements grow.',
    ],
  },
  {
    slug: 'is-800-and-wind-loads-kerala-roofing',
    title: 'Designing Steel Roofs & Canopies for Kerala Monsoon Wind Speeds (IS 875 & IS 800)',
    category: 'Roofing',
    publishedAt: '2026-10-24',
    readTime: '5 min read',
    excerpt:
      'Selecting the right roof profile—aluminium, GI, stone-coated tiles or shingles—and fastening details for high-rainfall coastal districts.',
    coverImage: '/images/services/roofing/roofing-hero.jpg',
    content: [
      'Roofing failures in Kerala rarely happen because of sheet thickness alone—they almost always originate in undersized purlin spacing, improper wind uplift calculations, or unsealed fasteners.',
      'At Indograce Projects, every truss and portal frame is checked against IS 800:2007 structural steel rules and IS 875 Part 3 wind loads before fabrication begins.',
      'Whether you choose heavy-duty GI industrial sheets, corrosion-resistant aluminium, stone-coated steel tiles or architectural shingles, proper overlap sealing and gutter sizing keep interiors bone-dry through monsoon squalls.',
    ],
  },
  {
    slug: 'steel-frame-homes-a-frame-kerala',
    title: 'Inside Modern PEB Homes: Contemporary & A-Frame Steel Living in Kerala',
    category: 'PEB Homes',
    publishedAt: '2026-10-05',
    readTime: '4 min read',
    excerpt:
      'Why homeowners are adopting steel-framed contemporary and A-frame designs with insulated dry-wall partitions and faster handovers.',
    coverImage: '/images/projects/a-frame-home/cover.jpg',
    content: [
      'A-frame and contemporary PEB residences combine clean geometric silhouettes with rapid bolted assembly, minimising site disruption on sloped or narrow plots.',
      'Paired with cement-board partitions, thermal insulation, louver facades and bamboo-charcoal interior panels, modern steel homes achieve acoustic comfort and crisp architectural finishes.',
      'Talk to our engineering desk at 16th Milestone, Thonnakkal to explore floor plans and structural options tailored to your plot.',
    ],
  },
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return posts.find((p) => p.slug === slug);
}

