// content/testimonials.ts
// [CLIENT TO CONFIRM: replace placeholders with real verified client quotes]

export type Testimonial = {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  projectSlug?: string;
  isPlaceholder: boolean;
};

export const testimonials: Testimonial[] = [
  {
    id: 'testimonial-1',
    quote: '[CLIENT TO CONFIRM: Verified feedback from Kollam Auditorium project stakeholders.]',
    author: '[CLIENT TO CONFIRM]',
    role: 'Project Stakeholder',
    company: 'Kollam Auditorium',
    projectSlug: 'kollam-auditorium',
    isPlaceholder: true,
  },
  {
    id: 'testimonial-2',
    quote: '[CLIENT TO CONFIRM: Verified feedback from Axo Media Showroom, Trivandrum.]',
    author: '[CLIENT TO CONFIRM]',
    role: 'Management',
    company: 'Axo Media Showroom',
    projectSlug: 'axo-media-showroom',
    isPlaceholder: true,
  },
  {
    id: 'testimonial-3',
    quote: '[CLIENT TO CONFIRM: Verified feedback from Sharavana Bhavan hospitality build.]',
    author: '[CLIENT TO CONFIRM]',
    role: 'Operations',
    company: 'Sharavana Bhavan',
    projectSlug: 'sharavana-bhavan-restaurant',
    isPlaceholder: true,
  },
];
