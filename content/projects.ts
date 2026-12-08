// content/projects.ts
// Featured and catalog projects — fallback JSON/TS data when Sanity CMS is not configured

export type Project = {
  slug: string;
  title: string;
  location: string;
  buildingType: string;
  categorySlug: string; // links to /categories/[slug]
  serviceSlug: string;  // legacy compatibility
  size?: string;        // [CLIENT TO CONFIRM]
  span?: string;        // [CLIENT TO CONFIRM]
  duration?: string;    // [CLIENT TO CONFIRM]
  client?: string;      // [CLIENT TO CONFIRM]
  completedYear?: number;
  coverImage: string;
  images: string[];
  altText: string;
  description: string;
  highlights: string[];
  featured: boolean;
};

export const projects: Project[] = [
  {
    slug: 'kollam-auditorium',
    title: 'Kollam Auditorium',
    location: 'Kollam, Kerala',
    buildingType: 'PEB Auditorium',
    categorySlug: 'peb-auditoriums',
    serviceSlug: 'auditoriums-hotels-restaurants',
    size: '[CLIENT TO CONFIRM]',
    span: '[CLIENT TO CONFIRM]',
    duration: '[CLIENT TO CONFIRM]',
    client: '[CLIENT TO CONFIRM]',
    coverImage: '/images/projects/kollam-auditorium/cover.jpg',
    images: [
      '/images/projects/kollam-auditorium/01.jpg',
      '/images/projects/kollam-auditorium/02.jpg',
      '/images/projects/kollam-auditorium/03.jpg',
    ],
    altText: 'Pre-engineered steel auditorium in Kollam by Indograce Projects',
    description:
      'A large clear-span pre-engineered steel auditorium in Kollam engineered for unobstructed interior sightlines, acoustic roof cladding and rapid steel erection.',
    highlights: ['Column-free span', 'Acoustic roofing integration', 'IS 800:2007 steel portal frame'],
    featured: true,
  },
  {
    slug: 'sharavana-bhavan-restaurant',
    title: 'Sharavana Bhavan',
    location: 'Kerala',
    buildingType: 'Steel Restaurant',
    categorySlug: 'peb-hotels',
    serviceSlug: 'auditoriums-hotels-restaurants',
    size: '[CLIENT TO CONFIRM]',
    span: '[CLIENT TO CONFIRM]',
    duration: '[CLIENT TO CONFIRM]',
    client: 'Sharavana Bhavan',
    coverImage: '/images/projects/sharavana-bhavan-restaurant/cover.jpg',
    images: [
      '/images/projects/sharavana-bhavan-restaurant/01.jpg',
      '/images/projects/sharavana-bhavan-restaurant/02.jpg',
    ],
    altText: 'Pre-engineered steel restaurant building for Sharavana Bhavan in Kerala by Indograce Projects',
    description:
      'Pre-engineered hospitality structure for Sharavana Bhavan in Kerala — fast-track steel framing, weatherproof roofing and full commercial interior fit-out.',
    highlights: ['Fast-track hospitality build', 'Weatherproof roofing', 'Complete interior fit-out'],
    featured: true,
  },
  {
    slug: 'axo-media-showroom',
    title: 'Axo Media Showroom',
    location: 'Trivandrum, Kerala',
    buildingType: 'Trivandrum',
    categorySlug: 'commercial-buildings',
    serviceSlug: 'commercial-buildings',
    size: '[CLIENT TO CONFIRM]',
    span: '[CLIENT TO CONFIRM]',
    duration: '[CLIENT TO CONFIRM]',
    client: 'Axo Media',
    coverImage: '/images/projects/axo-media-showroom/cover.jpg',
    images: [
      '/images/projects/axo-media-showroom/01.jpg',
      '/images/projects/axo-media-showroom/02.jpg',
    ],
    altText: 'Axo Media commercial steel showroom in Trivandrum by Indograce Projects',
    description:
      'Modern commercial retail showroom for Axo Media in Trivandrum featuring a precision steel portal frame, structural glazing facade and architectural cladding.',
    highlights: ['Glazed commercial facade', 'Precision steel portal frame', 'Compressed handover schedule'],
    featured: true,
  },
  {
    slug: 'contemporary-peb-homes',
    title: 'Contemporary Homes',
    location: 'Kerala',
    buildingType: 'PEB Homes',
    categorySlug: 'peb-homes',
    serviceSlug: 'peb-homes',
    size: '[CLIENT TO CONFIRM]',
    span: '[CLIENT TO CONFIRM]',
    duration: '[CLIENT TO CONFIRM]',
    client: '[CLIENT TO CONFIRM]',
    coverImage: '/images/projects/a-frame-home/cover.jpg',
    images: ['/images/projects/a-frame-home/01.jpg'],
    altText: 'Contemporary pre-engineered steel home in Kerala by Indograce Projects',
    description:
      'Contemporary and A-frame steel residences engineered for Kerala climate conditions — lighter foundation loads, insulated wall assemblies and crisp modern rooflines.',
    highlights: ['Insulated panel envelopes', 'Engineered for Kerala monsoons', 'Flexible open-plan spans'],
    featured: true,
  },
  {
    slug: 'football-turf',
    title: 'Football Turf Enclosure',
    location: 'Trivandrum, Kerala',
    buildingType: 'Sports Turf',
    categorySlug: 'sports-turfs',
    serviceSlug: 'sports-turfs',
    size: '[CLIENT TO CONFIRM]',
    span: '[CLIENT TO CONFIRM]',
    duration: '[CLIENT TO CONFIRM]',
    client: '[CLIENT TO CONFIRM]',
    coverImage: '/images/projects/football-turf/cover.jpg',
    images: ['/images/projects/football-turf/01.jpg'],
    altText: 'Covered steel football turf enclosure in Trivandrum by Indograce Projects',
    description:
      'Covered all-weather football turf featuring a wide-span steel frame, high eave height, polycarbonate daylight panels and floodlight mounting.',
    highlights: ['All-weather pitch cover', 'High eave clearance', 'LED floodlight provisions'],
    featured: true,
  },
  {
    slug: 'container-cafe',
    title: 'Container Cafe',
    location: 'Kerala',
    buildingType: 'PEB Hotels',
    categorySlug: 'peb-hotels',
    serviceSlug: 'auditoriums-hotels-restaurants',
    size: '[CLIENT TO CONFIRM]',
    span: '[CLIENT TO CONFIRM]',
    duration: '[CLIENT TO CONFIRM]',
    client: '[CLIENT TO CONFIRM]',
    coverImage: '/images/projects/container-cafe/cover.jpg',
    images: ['/images/projects/container-cafe/01.jpg'],
    altText: 'Modular steel container cafe with canopy extension in Kerala by Indograce Projects',
    description:
      'Modular steel cafe combining repurposed container geometry with an outdoor steel canopy, polycarbonate daylight roofing and customized interior finishes.',
    highlights: ['Modular fabrication', 'Outdoor canopy extension', 'Customized interior finishes'],
    featured: true,
  },
  {
    slug: 'peb-industrial-warehouse',
    title: 'PEB Industrial Warehouse',
    location: 'Kerala',
    buildingType: 'Industrial PEB',
    categorySlug: 'industrial-buildings',
    serviceSlug: 'industrial-buildings',
    size: '[CLIENT TO CONFIRM]',
    span: '[CLIENT TO CONFIRM]',
    duration: '[CLIENT TO CONFIRM]',
    client: '[CLIENT TO CONFIRM]',
    coverImage: '/images/projects/peb-industrial-warehouse/cover.jpg',
    images: ['/images/projects/peb-industrial-warehouse/01.jpg'],
    altText: 'Pre-engineered industrial steel warehouse in Kerala by Indograce Projects',
    description:
      'Heavy-duty clear-span PEB industrial warehouse with high eave clearance, ridge ventilation and industrial rolling shutters.',
    highlights: ['Wide clear span', 'Ridge ventilation', 'Heavy-duty rolling shutters'],
    featured: false,
  },
  {
    slug: 'hospital-project',
    title: 'Hospital Building',
    location: 'Kerala',
    buildingType: 'Commercial PEB',
    categorySlug: 'commercial-buildings',
    serviceSlug: 'commercial-buildings',
    size: '[CLIENT TO CONFIRM]',
    span: '[CLIENT TO CONFIRM]',
    duration: '[CLIENT TO CONFIRM]',
    client: '[CLIENT TO CONFIRM]',
    coverImage: '/images/projects/hospital-project/cover.jpg',
    images: ['/images/projects/hospital-project/01.jpg'],
    altText: 'Pre-engineered steel hospital building in Kerala by Indograce Projects',
    description:
      'Multi-bay steel-framed healthcare facility engineered for seismic compliance, fire-rated partitions and hygienic interior wall systems.',
    highlights: ['Seismic zone engineered', 'Fire-rated partitions', 'Fast structural erection'],
    featured: false,
  },
  {
    slug: 'school-building',
    title: 'School Building',
    location: 'Kerala',
    buildingType: 'Commercial PEB',
    categorySlug: 'commercial-buildings',
    serviceSlug: 'commercial-buildings',
    size: '[CLIENT TO CONFIRM]',
    span: '[CLIENT TO CONFIRM]',
    duration: '[CLIENT TO CONFIRM]',
    client: '[CLIENT TO CONFIRM]',
    coverImage: '/images/projects/school-building/cover.jpg',
    images: ['/images/projects/school-building/01.jpg'],
    altText: 'Pre-engineered steel school campus building in Kerala by Indograce Projects',
    description:
      'Modular school block and assembly space fabricated in-house to meet tight academic-calendar deadlines.',
    highlights: ['Modular classroom bays', 'Expandable structural grid', 'Insulated roof deck'],
    featured: false,
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export const featuredProjects = projects.filter((p) => p.featured);
