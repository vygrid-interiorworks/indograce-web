// content/categories.ts
// Exact 12-category tree from the Indograce Projects specification

export type CategoryItem = {
  number: string;
  slug: string;
  title: string;
  subcategories: string[];
  shortDesc: string;
  longDesc: string;
  previewImage: string;
  keywords: string[];
  oldSlugs?: string[];
};

export const categories: CategoryItem[] = [
  {
    number: '01',
    slug: 'commercial-buildings',
    title: 'Commercial Buildings',
    subcategories: ['Showrooms', 'Shops', 'Schools', 'Hospitals'],
    shortDesc: 'Showrooms, retail shops, schools and hospitals engineered with high-speed steel frames.',
    longDesc:
      'Pre-engineered commercial steel buildings tailored for Kerala businesses, educational campuses and healthcare facilities. Fast erection, wide column-free bays and architectural cladding.',
    previewImage: '/images/projects/axo-media-showroom/cover.jpg',
    keywords: ['commercial steel buildings Kerala', 'PEB showroom Trivandrum', 'steel school building Kerala'],
    oldSlugs: ['commercial', 'showrooms', 'shops'],
  },
  {
    number: '02',
    slug: 'industrial-buildings',
    title: 'Industrial Buildings',
    subcategories: ['Factories', 'Warehouses', 'Petrol Pumps', 'Cold Storage'],
    shortDesc: 'Heavy-duty factories, clear-span warehouses, petrol pumps and insulated cold storage.',
    longDesc:
      'Industrial PEB structures built to IS 800:2007 and IS 875 wind-load codes. Engineered for heavy crane girders, high eave clearances and rapid installation.',
    previewImage: '/images/projects/peb-industrial-warehouse/cover.jpg',
    keywords: ['industrial PEB buildings Kerala', 'warehouses Trivandrum', 'factory construction Kerala'],
    oldSlugs: ['industrial', 'warehouses', 'factories'],
  },
  {
    number: '03',
    slug: 'peb-auditoriums',
    title: 'PEB Auditoriums',
    subcategories: ['Mini Auditoriums', 'Convention Centre and Hotels'],
    shortDesc: 'Wide column-free mini auditoriums and convention centres built for unobstructed sightlines.',
    longDesc:
      'Large clear-span steel portal frames designed for mini auditoriums and convention halls across Kerala, delivering rapid erection and acoustic roof integration.',
    previewImage: '/images/projects/kollam-auditorium/cover.jpg',
    keywords: ['PEB auditoriums Kerala', 'convention centre construction Trivandrum'],
    oldSlugs: ['auditorium', 'auditoriums'],
  },
  {
    number: '04',
    slug: 'peb-hotels',
    title: 'PEB Hotels',
    subcategories: ['Restaurants', 'Cafes'],
    shortDesc: 'Pre-engineered steel hotels, signature restaurants and modular container cafes.',
    longDesc:
      'Hospitality structures engineered to open faster. From full-service restaurants to modular steel cafes, delivered turnkey with architectural cladding and interiors.',
    previewImage: '/images/projects/sharavana-bhavan-restaurant/cover.jpg',
    keywords: ['PEB hotels Kerala', 'steel restaurant construction Trivandrum', 'container cafe Kerala'],
    oldSlugs: ['hotels', 'restaurants', 'cafes'],
  },
  {
    number: '05',
    slug: 'sports-turfs',
    title: 'Sports Turfs',
    subcategories: ['Football Turfs', 'Badminton Courts', 'Sports Gallery'],
    shortDesc: 'Weatherproof football turfs, indoor badminton courts and elevated spectator galleries.',
    longDesc:
      'All-weather covered steel sports arenas with high eave clearance, long clear spans, side netting supports and floodlight mounting.',
    previewImage: '/images/projects/football-turf/cover.jpg',
    keywords: ['football turf construction Kerala', 'badminton court steel structure Trivandrum'],
    oldSlugs: ['sports', 'sports-turf'],
  },
  {
    number: '06',
    slug: 'peb-homes',
    title: 'PEB Homes',
    subcategories: ['Contemporary', 'Conventional', 'A-Frame'],
    shortDesc: 'Contemporary, conventional and A-frame steel homes engineered for Kerala terrain.',
    longDesc:
      'Precision-fabricated residential steel homes combining lighter dead loads with insulated wall panels, modern glazing and significantly faster site handover.',
    previewImage: '/images/projects/a-frame-home/cover.jpg',
    keywords: ['PEB homes Kerala', 'steel frame house Trivandrum', 'A-frame home Kerala'],
    oldSlugs: ['homes', 'a-frame-homes'],
  },
  {
    number: '07',
    slug: 'residential-roofing',
    title: 'Residential Roofing',
    subcategories: ['Aluminium and GI', 'Stone Coated', 'Shingles'],
    shortDesc: 'Aluminium, GI sheets, stone-coated tiles and architectural shingles installed across Kerala.',
    longDesc:
      'Complete residential and commercial truss & roofing packages engineered for heavy monsoon rainfall and coastal corrosion resistance.',
    previewImage: '/images/services/roofing/roofing-hero.jpg',
    keywords: ['best roofing contractors in Trivandrum', 'stone coated roofing Kerala', 'shingles Trivandrum'],
    oldSlugs: ['roofing'],
  },
  {
    number: '08',
    slug: 'gates-and-shutters',
    title: 'Gates and Shutters',
    subcategories: ['Sliding Gates', 'Swing Gates', 'Rolling Shutters'],
    shortDesc: 'Custom fabricated steel gates, automated sliding gates and heavy-duty rolling shutters.',
    longDesc:
      'Security and architectural access systems fabricated in-house at Thonnakkal with anti-corrosive priming and precision hardware.',
    previewImage: '/images/services/interiors-addons/interiors-addons-hero.jpg',
    keywords: ['steel gates Trivandrum', 'rolling shutters Kerala'],
    oldSlugs: ['gates', 'shutters'],
  },
  {
    number: '09',
    slug: 'mezzanine-floor',
    title: 'Mezzanine Floor',
    subcategories: ['Industrial Mezzanines', 'Commercial Decking'],
    shortDesc: 'Structural steel mezzanine floors that double usable interior space without expanding footprint.',
    longDesc:
      'Heavy-duty bolted steel mezzanine decks with corrugated metal decking sheets, engineered to retrofit into warehouses, showrooms and shops.',
    previewImage: '/images/services/industrial-buildings/industrial-buildings-hero.jpg',
    keywords: ['mezzanine floor Trivandrum', 'steel mezzanine Kerala'],
    oldSlugs: ['mezzanine'],
  },
  {
    number: '10',
    slug: 'hand-rails',
    title: 'Hand Rails',
    subcategories: ['SS Handrails', 'MS Architectural Railings', 'Balustrades'],
    shortDesc: 'Stainless steel and mild steel handrails, staircase balustrades and balcony safety rails.',
    longDesc:
      'Precision-welded and finished steel railings designed for residences, commercial complexes, hospitals and auditorium galleries.',
    previewImage: '/images/services/commercial-buildings/commercial-buildings-hero.jpg',
    keywords: ['steel handrails Trivandrum', 'SS railings Kerala'],
    oldSlugs: ['handrails'],
  },
  {
    number: '11',
    slug: 'car-porches',
    title: 'Car Porches',
    subcategories: [
      'Modern Steel Frame',
      'Decking Sheet with Floor',
      'Polycarbonate and Glass',
      'Outdoor Canopy',
    ],
    shortDesc: 'Modern steel frame car porches, decking sheet floors, polycarbonate, glass & outdoor canopies.',
    longDesc:
      'Cantilevered and portal-framed car porches and outdoor canopies fabricated to resist Kerala sun and monsoon winds.',
    previewImage: '/images/services/car-porches-canopies/car-porches-canopies-hero.jpg',
    keywords: ['car porch Trivandrum', 'polycarbonate canopy Kerala', 'glass car porch Trivandrum'],
    oldSlugs: ['porches', 'car-porches-canopies'],
  },
  {
    number: '12',
    slug: 'customized-interiors',
    title: 'Customized Interiors',
    subcategories: [
      'Cement Board Partition',
      'Louvers Wall',
      'Bamboo Charcoal Wall',
      'PU Stone Wall',
    ],
    shortDesc: 'Cement board partitions, louver walls, bamboo charcoal panels and PU stone feature walls.',
    longDesc:
      'Modern dry-wall interior packages tailored for PEB buildings, offices, showrooms and contemporary homes.',
    previewImage: '/images/projects/container-cafe/cover.jpg',
    keywords: ['customized interiors Trivandrum', 'cement board partition Kerala', 'PU stone wall Kerala'],
    oldSlugs: ['interiors', 'interiors-addons'],
  },
];

export function getCategoryBySlug(slug: string): CategoryItem | undefined {
  return categories.find((c) => c.slug === slug);
}

