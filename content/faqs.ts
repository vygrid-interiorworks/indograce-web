// content/faqs.ts

export type Faq = {
  question: string;
  answer: string;
  category: 'general' | 'technical' | 'pricing' | 'process';
};

export const faqs: Faq[] = [
  {
    question: 'What is a pre-engineered building (PEB)?',
    answer:
      'A pre-engineered building is a steel structure designed and fabricated in a factory to precise specifications, then transported and erected on site. The primary frame, secondary structure, roofing and cladding are all engineered as a single integrated system, which reduces on-site work, waste and overall construction time compared to conventional RCC or conventional steel construction.',
    category: 'general',
  },
  {
    question: 'How much faster is PEB compared to conventional construction?',
    answer:
      'On comparable structures, PEB erection typically takes 40–60% less time than conventional RCC construction because the primary steelwork is factory-fabricated and site work is limited to foundation, erection and cladding. Exact timelines depend on the size of the building, site access and foundation complexity. [CONFIRM: insert a project-specific example once client confirms numbers]',
    category: 'technical',
  },
  {
    question: 'What sizes of building can Indograce Projects handle?',
    answer:
      'We handle structures from small car porches and canopies right up to large industrial warehouses and auditoriums with column-free spans. Contact us with your site dimensions and we will advise the most suitable structural system.',
    category: 'general',
  },
  {
    question: 'Do you work outside Trivandrum?',
    answer:
      'Yes. While our office and fabrication facility are based in Trivandrum, we take on projects across Kerala and selected locations in South India. All projects are managed by our in-house teams.',
    category: 'general',
  },
  {
    question: 'What is included in a turnkey PEB project?',
    answer:
      'Our turnkey projects typically include structural design, foundation drawings, steel fabrication, transportation, site erection, roofing, cladding and optional interior fit-out. We coordinate with civil contractors for the foundation slab and can manage that too on request.',
    category: 'process',
  },
  {
    question: 'How is a PEB building priced?',
    answer:
      'Pricing depends on the type of building, clear span, eave height, roof slope, cladding specification and location. We provide detailed quotations after understanding your requirements. Contact us for a free, no-obligation estimate.',
    category: 'pricing',
  },
  {
    question: 'Are PEB buildings safe in Kerala\'s weather conditions?',
    answer:
      'Yes. All our structures are designed to IS 800 (structural steel), IS 875 (wind and snow loads) and, where required, IS 1893 (seismic zones). Kerala falls in wind zones and seismic zones that our standard designs account for. We also specify corrosion-resistant coatings and roofing systems suited to high-rainfall environments.',
    category: 'technical',
  },
  {
    question: 'What roofing systems do you install?',
    answer:
      'We supply and install aluminium roofing sheets, galvanised iron (GI) roofing, stone-coated metal tiles and architectural shingles. We can also advise on insulation under-layers for thermal comfort. See our Roofing service page for details.',
    category: 'technical',
  },
  {
    question: 'Can I add a mezzanine floor to an existing steel building?',
    answer:
      'In most cases, yes — provided the existing primary structure has adequate capacity. We will inspect the existing frame, run a structural check and design a mezzanine system that ties in safely. This is one of the key advantages of a steel building: future expansion is straightforward.',
    category: 'technical',
  },
  {
    question: 'How do I get a quote?',
    answer:
      'Fill in our online quote form with your building type, approximate size and location, or call us on +91 9744718000. You can also WhatsApp us on +91 9388125675. We will respond within one working day.',
    category: 'process',
  },
];

