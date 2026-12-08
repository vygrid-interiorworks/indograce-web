// sanity/schemas/category.ts
export const categorySchema = {
  name: 'category',
  title: 'Category',
  type: 'document',
  fields: [
    { name: 'number', title: 'Display Number (e.g. 01)', type: 'string' },
    { name: 'title', title: 'Category Title', type: 'string' },
    { name: 'slug', title: 'Slug', type: 'slug', options: { source: 'title' } },
    { name: 'subcategories', title: 'Sub-categories', type: 'array', of: [{ type: 'string' }] },
    { name: 'shortDesc', title: 'Short Description', type: 'text' },
    { name: 'longDesc', title: 'Long Description', type: 'text' },
    { name: 'previewImage', title: 'Preview Image', type: 'image', options: { hotspot: true } },
    { name: 'keywords', title: 'SEO Keywords', type: 'array', of: [{ type: 'string' }] },
  ],
};

