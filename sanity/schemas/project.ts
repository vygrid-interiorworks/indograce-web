// sanity/schemas/project.ts
export const projectSchema = {
  name: 'project',
  title: 'Project',
  type: 'document',
  fields: [
    { name: 'title', title: 'Project Title', type: 'string' },
    { name: 'slug', title: 'Slug', type: 'slug', options: { source: 'title' } },
    { name: 'location', title: 'Location', type: 'string' },
    { name: 'buildingType', title: 'Building Type', type: 'string' },
    { name: 'category', title: 'Category', type: 'reference', to: [{ type: 'category' }] },
    { name: 'size', title: 'Built-up Area', type: 'string' },
    { name: 'span', title: 'Clear Span', type: 'string' },
    { name: 'duration', title: 'Project Duration', type: 'string' },
    { name: 'client', title: 'Client Name', type: 'string' },
    { name: 'coverImage', title: 'Cover Image', type: 'image', options: { hotspot: true } },
    { name: 'images', title: 'Gallery Images', type: 'array', of: [{ type: 'image', options: { hotspot: true } }] },
    { name: 'altText', title: 'Cover Alt Text', type: 'string' },
    { name: 'description', title: 'Description', type: 'text' },
    { name: 'highlights', title: 'Engineering Highlights', type: 'array', of: [{ type: 'string' }] },
    { name: 'featured', title: 'Featured on Homepage', type: 'boolean' },
  ],
};

