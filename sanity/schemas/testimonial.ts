// sanity/schemas/testimonial.ts
export const testimonialSchema = {
  name: 'testimonial',
  title: 'Testimonial',
  type: 'document',
  fields: [
    { name: 'quote', title: 'Client Quote', type: 'text' },
    { name: 'author', title: 'Author Name', type: 'string' },
    { name: 'role', title: 'Role', type: 'string' },
    { name: 'company', title: 'Company / Project Name', type: 'string' },
    { name: 'project', title: 'Linked Project', type: 'reference', to: [{ type: 'project' }] },
  ],
};

