// content/site.ts
// Global site configuration — fallback JSON/TS data when Sanity CMS is not configured

export const site = {
  name: 'Indograce Projects',
  shortName: 'INDOGRACE',
  tagline: 'PROJECTS · KERALA',
  heroKicker: "KERALA'S MARKETPLACE FOR PRE-ENGINEERED CONSTRUCTION",
  description:
    'PEB buildings, steel homes, roofing and interiors at affordable prices. Designed, fabricated and erected from Thonnakkal, Trivandrum.',
  url: 'https://indograce.com',

  contact: {
    address: 'Indograce Projects, 16th Milestone, Thonnakkal, Trivandrum, Kerala, India 695317',
    shortAddress: '16th Milestone, Thonnakkal, Trivandrum, Kerala 695317',
    phone: '+91 97447 18000',
    phoneHref: 'tel:+919744718000',
    whatsapp: '+91 93881 25675',
    whatsappNumber: '919388125675',
    whatsappUrl: 'https://api.whatsapp.com/send?phone=919388125675',
    email: 'info@indograce.com',
    mapUrl:
      'https://maps.google.com/?q=Indograce+Projects,16th+Milestone,Thonnakkal,Trivandrum,Kerala+695317',
  },

  hours: {
    display: '08:00 to 20:00, Sunday to Saturday',
    schema: 'Su-Sa 08:00-20:00',
  },

  social: {
    facebook: 'https://www.facebook.com/BuildingMaterialsHub',
    instagram: 'https://www.instagram.com/buildhub_tvm',
    pinterest: 'https://www.pinterest.com/buildhubtvm',
    youtube: 'https://www.youtube.com/@buildhubtvm', // [CLIENT TO CONFIRM exact YouTube handle]
  },

  // [CLIENT TO CONFIRM: replace with verified numbers]
  stats: null as null | {
    yearsInBusiness: string;
    projectsDelivered: string;
    sqFtBuilt: string;
  },
} as const;

export type SiteConfig = typeof site;
